<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_registration_validates_and_hashes_password(): void
    {
        $account = [
            'name' => 'Ayu',
            'email' => 'ayu@example.test',
            'password' => 'contoh-sandi-aman',
            'password_confirmation' => 'contoh-sandi-aman',
        ];

        $this->postJson('/api/register', [...$account, 'password_confirmation' => 'berbeda'])
            ->assertUnprocessable()->assertJsonValidationErrors('password');

        $this->postJson('/api/register', $account)->assertCreated()
            ->assertJsonPath('data.email', $account['email'])
            ->assertJsonMissingPath('data.password');

        $this->assertTrue(Hash::check($account['password'], User::firstOrFail()->password));
        $this->postJson('/api/register', $account)->assertUnprocessable()->assertJsonValidationErrors('email');
    }

    public function test_logout_revokes_only_the_current_token(): void
    {
        $user = User::factory()->create();

        $this->postJson('/api/login', ['email' => $user->email, 'password' => 'wrong-password'])
            ->assertUnauthorized();

        $token = $this->postJson('/api/login', ['email' => $user->email, 'password' => 'password'])
            ->assertOk()->assertJsonPath('token_type', 'Bearer')->json('token');
        $otherToken = $user->createToken('other-session')->plainTextToken;

        Auth::forgetGuards();
        $this->withToken($token)->postJson('/api/logout')->assertOk();

        Auth::forgetGuards();
        $this->getJson('/api/posts')->assertUnauthorized();

        Auth::forgetGuards();
        $this->withToken($otherToken)->getJson('/api/posts')->assertOk();
    }

    public function test_post_endpoints_require_a_current_token(): void
    {
        $this->get('/api/posts')->assertUnauthorized()->assertJsonStructure(['message']);
        $this->getJson('/api/posts/1')->assertUnauthorized();
        $this->postJson('/api/posts')->assertUnauthorized();
        $this->putJson('/api/posts/1')->assertUnauthorized();
        $this->deleteJson('/api/posts/1')->assertUnauthorized();
        $this->postJson('/api/logout')->assertUnauthorized();

        $token = User::factory()->create()->createToken('expired', ['*'], now()->subMinute())->plainTextToken;
        $this->withToken($token)->getJson('/api/posts')->assertUnauthorized();
    }

    public function test_authenticated_users_can_read_posts_with_server_side_pagination(): void
    {
        $author = User::factory()->create();
        $reader = User::factory()->create();

        foreach (range(1, 11) as $index) {
            $author->posts()->create(['title' => "Post $index", 'content' => 'Isi post']);
        }

        $this->withToken($reader->createToken('reader')->plainTextToken)
            ->getJson('/api/posts')
            ->assertOk()->assertJsonCount(10, 'data')
            ->assertJsonPath('data.0.title', 'Post 11')
            ->assertJsonPath('data.0.can_manage', false)
            ->assertJsonPath('meta.total', 11)
            ->assertJsonPath('meta.per_page', 10);

        $this->getJson('/api/posts?page=2')->assertOk()->assertJsonCount(1, 'data')
            ->assertJsonPath('data.0.title', 'Post 1')
            ->assertJsonPath('data.0.author.name', $author->name)
            ->assertJsonMissingPath('data.0.author.email')
            ->assertJsonPath('meta.current_page', 2);

        $this->getJson('/api/posts?page=0')->assertUnprocessable()->assertJsonValidationErrors('page');
    }

    public function test_only_the_owner_can_update_or_delete_a_post(): void
    {
        $owner = User::factory()->create();
        $reader = User::factory()->create();
        $ownerToken = $owner->createToken('owner')->plainTextToken;
        $payload = ['title' => 'Post awal', 'content' => 'Isi awal'];

        $id = $this->withToken($ownerToken)->postJson('/api/posts', [...$payload, 'user_id' => $reader->id])
            ->assertCreated()->assertJsonPath('data.author.id', $owner->id)
            ->assertJsonPath('data.can_manage', true)->json('data.id');
        $path = "/api/posts/$id";

        Auth::forgetGuards();
        $this->withToken($reader->createToken('reader')->plainTextToken);
        $this->getJson($path)->assertOk()->assertJsonPath('data.title', 'Post awal');
        $this->putJson($path, $payload)->assertForbidden();
        $this->deleteJson($path)->assertForbidden();

        Auth::forgetGuards();
        $this->withToken($ownerToken);
        $this->postJson('/api/posts', ['title' => ' ', 'content' => ''])
            ->assertUnprocessable()->assertJsonValidationErrors(['title', 'content']);
        $this->putJson($path, ['title' => ''])->assertUnprocessable()->assertJsonValidationErrors(['title', 'content']);
        $this->putJson($path, [...$payload, 'title' => 'Post diperbarui'])
            ->assertOk()->assertJsonPath('data.title', 'Post diperbarui');
        $this->deleteJson($path)->assertOk();
        $this->getJson($path)->assertNotFound();
        $this->putJson($path, $payload)->assertNotFound();
        $this->deleteJson($path)->assertNotFound();
    }
}
