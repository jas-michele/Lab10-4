import { posts } from "../lib/posts";
import { Link } from "react-router-dom";

export function Blog() {
    return (
        <div>
            <h1>Blog</h1>

            {posts.map(post => (
                <div key={post.id}>
                    <Link to={`/blog/${post.slug}`}>
                        {post.title}
                    </Link>
                </div>
            ))}
        </div>
    )
}