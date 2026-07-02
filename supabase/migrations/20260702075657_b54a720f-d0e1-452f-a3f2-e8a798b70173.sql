CREATE INDEX IF NOT EXISTS idx_blog_posts_status_slug ON public.blog_posts (status, slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status_published_at ON public.blog_posts (status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_status_category_published_at ON public.blog_posts (status, category, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_rate_limits_ip_window ON public.rate_limits (ip_hash, window_start DESC);