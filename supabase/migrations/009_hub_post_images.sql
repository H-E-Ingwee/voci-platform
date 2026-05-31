-- Hub post images and author delete rights
ALTER TABLE hub_posts ADD COLUMN IF NOT EXISTS image_url TEXT;

CREATE POLICY hub_posts_delete_author ON hub_posts FOR DELETE
  USING (auth.uid() = author_id);

CREATE POLICY hub_posts_update_author ON hub_posts FOR UPDATE
  USING (auth.uid() = author_id);
