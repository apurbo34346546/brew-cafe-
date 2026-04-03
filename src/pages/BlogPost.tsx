import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { collection, query, where, getDocs, limit } from 'firebase/firestore';
import { db } from '../firebase';
import ReactMarkdown from 'react-markdown';
import { Calendar, User, Tag, ArrowLeft, Share2, MessageCircle } from 'lucide-react';

const BlogPost = () => {
  const { slug } = useParams();
  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const q = query(collection(db, 'blogPosts'), where('slug', '==', slug), limit(1));
        const querySnapshot = await getDocs(q);
        if (!querySnapshot.empty) {
          setPost({ id: querySnapshot.docs[0].id, ...querySnapshot.docs[0].data() });
        } else {
          // Placeholder fallback
          const placeholders: any = {
            'art-of-perfect-croissant': {
              title: 'The Art of the Perfect Croissant',
              content: `
# The Secret to Flakiness

Making a croissant is a labor of love. It takes three days of meticulous preparation, from the initial dough mixing to the final bake.

## The Ingredients
We use only the finest French butter with 82% fat content. This is crucial for creating those distinct, paper-thin layers that shatter when you bite into them.

## The Process
1. **Dough Preparation**: A slow fermentation process that develops flavor.
2. **Lamination**: Folding the butter into the dough multiple times.
3. **Resting**: Giving the gluten time to relax between folds.
4. **Baking**: High heat to create steam and lift those layers.

Visit us at Brew Sylhet to taste the result of this dedication!
              `,
              author: 'Chef Marc',
              category: 'Café Culture',
              createdAt: '2024-03-15T10:00:00Z',
              imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=1200'
            }
          };
          setPost(placeholders[slug as string] || null);
        }
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [slug]);

  if (loading) return <div className="pt-40 text-center">Loading...</div>;
  if (!post) return <div className="pt-40 text-center">Post not found.</div>;

  return (
    <div className="pt-32 pb-24">
      <article className="container mx-auto px-6 max-w-4xl">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm font-bold text-cafe-gold mb-8 hover:translate-x-1 transition-transform">
          <ArrowLeft size={16} /> Back to Journal
        </Link>

        <header className="mb-12">
          <div className="flex items-center gap-4 text-xs text-cafe-gold font-bold uppercase tracking-widest mb-6">
            <span className="flex items-center gap-1"><Tag size={12} /> {post.category}</span>
            <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(post.createdAt).toLocaleDateString()}</span>
            <span className="flex items-center gap-1"><User size={12} /> {post.author}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-serif mb-8 leading-tight">{post.title}</h1>
          <div className="h-[500px] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src={post.imageUrl} 
              alt={post.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        </header>

        <div className="prose prose-lg max-w-none prose-serif prose-cafe-brown">
          <div className="markdown-body">
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </div>
        </div>

        <footer className="mt-16 pt-8 border-t border-cafe-brown/10 flex flex-wrap justify-between items-center gap-6">
          <div className="flex gap-4">
            <button className="flex items-center gap-2 text-sm font-bold hover:text-cafe-gold transition-colors">
              <Share2 size={18} /> Share
            </button>
            <button className="flex items-center gap-2 text-sm font-bold hover:text-cafe-gold transition-colors">
              <MessageCircle size={18} /> Comments
            </button>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-cafe-brown/60">Tags:</span>
            {post.tags?.map((tag: string, i: number) => (
              <span key={i} className="text-xs bg-cafe-beige px-3 py-1 rounded-full font-medium">{tag}</span>
            ))}
          </div>
        </footer>
      </article>
    </div>
  );
};

export default BlogPost;
