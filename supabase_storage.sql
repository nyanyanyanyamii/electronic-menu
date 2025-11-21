-- 1. 创建存储桶 (Bucket)
insert into storage.buckets (id, name, public)
values ('dish-images', 'dish-images', true);

-- 2. 设置存储桶策略 (Policies)

-- 允许所有人查看图片 (Public Read)
create policy "Public Access"
  on storage.objects for select
  using ( bucket_id = 'dish-images' );

-- 允许匿名用户上传图片 (Anon Upload)
-- 注意：为了演示方便，允许所有匿名用户上传。生产环境建议限制为登录用户。
create policy "Anon Upload"
  on storage.objects for insert
  with check ( bucket_id = 'dish-images' );

-- 允许匿名用户删除自己上传的图片 (可选，这里暂不开启，防止恶意删除)
-- create policy "Anon Delete"
--   on storage.objects for delete
--   using ( bucket_id = 'dish-images' );
