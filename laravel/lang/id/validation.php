<?php

return [
    'required' => ':Attribute wajib diisi.',
    'string' => ':Attribute harus berupa teks.',
    'email' => 'Masukkan alamat email yang valid.',
    'integer' => ':Attribute harus berupa bilangan bulat.',
    'confirmed' => 'Konfirmasi kata sandi belum cocok.',
    'unique' => ':Attribute sudah digunakan.',
    'regex' => 'Kata sandi harus menggunakan maksimal 72 byte dan bebas karakter null.',
    'min' => [
        'numeric' => ':Attribute minimal :min.',
        'string' => ':Attribute minimal :min karakter.',
    ],
    'max' => [
        'numeric' => ':Attribute maksimal :max.',
        'string' => ':Attribute maksimal :max karakter.',
    ],
    'attributes' => [
        'name' => 'nama',
        'password' => 'kata sandi',
        'title' => 'judul',
        'content' => 'isi post',
        'page' => 'halaman',
    ],
];
