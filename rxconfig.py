import reflex as rx

config = rx.Config(
    app_name="MastroBistro",
    plugins=[
        rx.plugins.SitemapPlugin(),
        rx.plugins.TailwindV4Plugin(),
    ]
)
backend_url = 'http://localhost:8000'