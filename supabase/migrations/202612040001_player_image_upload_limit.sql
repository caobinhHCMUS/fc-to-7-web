update storage.buckets
set file_size_limit = 4194304
where id in ('player-portraits', 'gallery', 'club-branding');
