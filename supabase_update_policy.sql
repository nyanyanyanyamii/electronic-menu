-- Create a policy that allows anyone to update dishes
create policy "Anyone can update dishes"
  on menu for update
  using ( true )
  with check ( true );
