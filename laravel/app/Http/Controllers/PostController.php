<?php

namespace App\Http\Controllers;

use App\Http\Resources\PostResource;
use App\Models\Post;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class PostController extends Controller
{
    public function index(Request $request): AnonymousResourceCollection
    {
        $data = $request->validate(['page' => ['sometimes', 'required', 'integer', 'min:1', 'max:2147483647']]);

        return PostResource::collection(
            Post::with('author:id,name')->latest()->orderByDesc('id')->paginate(10, page: $data['page'] ?? 1)
        );
    }

    public function show(Post $post): PostResource
    {
        return new PostResource($post->load('author:id,name'));
    }

    public function store(Request $request): JsonResponse
    {
        $post = $request->user()->posts()->create($this->validatedPost($request));

        return $this->show($post)->response()->setStatusCode(201);
    }

    public function update(Request $request, Post $post): PostResource
    {
        $post->update($this->validatedPost($request));

        return $this->show($post);
    }

    public function destroy(Post $post): JsonResponse
    {
        $post->delete();

        return response()->json(['message' => 'Post berhasil dihapus.']);
    }

    private function validatedPost(Request $request): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'content' => ['required', 'string', 'max:10000'],
        ]);
    }
}
