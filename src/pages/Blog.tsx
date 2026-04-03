import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';
import { ArrowRight, Calendar, User, Tag } from 'lucide-react';

const Blog = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, 'blogPosts'), orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const postsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPosts(postsData);
      } catch (error) {
        console.error('Error fetching posts:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPosts();
  }, []);

  // Placeholder posts if none in DB
  const placeholderPosts = [
    {
      id: '1',
      title: 'The Art of the Perfect Croissant',
      slug: 'art-of-perfect-croissant',
      excerpt: 'Discover the secrets behind our flaky, buttery croissants and the traditional French techniques we use.',
      category: 'Café Culture',
      author: 'Chef Marc',
      createdAt: '2024-03-15T10:00:00Z',
      imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: '2',
      title: 'Why Sylhet is the Perfect Home for Brew Sylhet',
      slug: 'sylhet-home-brew-sylhet',
      excerpt: 'Exploring the connection between the tea capital of Bangladesh and our French-inspired coffee haven.',
      category: 'Lifestyle',
      author: 'Management',
      createdAt: '2024-03-10T14:30:00Z',
      imageUrl: 'https://images.unsplash.com/photo-1501339819358-ee5f8b17f390?auto=format&fit=crop&q=80&w=400'
    },
    {
      id: '3',
      title: 'Coffee Beans: From Farm to Your Cup',
      slug: 'coffee-beans-farm-to-cup',
      excerpt: 'A deep dive into our sourcing process and the premium Arabica beans we use for every brew.',
      category: 'Coffee',
      author: 'Barista Sam',
      createdAt: '2024-03-05T09:15:00Z',
      imageUrl: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&q=80&w=400'
    }
  ];

  const displayPosts = posts.length > 0 ? posts : placeholderPosts;

  return (
    <div className="pt-32 pb-24">
      <section className="container mx-auto px-6 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <span className="font-script text-3xl text-cafe-gold block mb-4">Our Journal</span>
          <h1 className="text-5xl font-serif mb-8">Stories from Brew Sylhet</h1>
          <p className="text-cafe-brown/70 leading-relaxed">
            Explore the world of coffee, lifestyle, and café culture through our curated articles and updates.
          </p>
        </motion.div>
      </section>

      {/* Blog Grid */}
      <section className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {displayPosts.map((post, i) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col group"
            >
              <Link to={`/blog/${post.slug}`} className="block h-64 overflow-hidden">
                <img 
                  src={post.imageUrl} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-4 text-xs text-cafe-gold font-bold uppercase tracking-widest mb-4">
                  <span className="flex items-center gap-1"><Tag size={12} /> {post.category}</span>
                  <span className="flex items-center gap-1"><Calendar size={12} /> {new Date(post.createdAt).toLocaleDateString()}</span>
                </div>
                <h2 className="text-2xl font-serif mb-4 group-hover:text-cafe-gold transition-colors">
                  <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                </h2>
                <p className="text-cafe-brown/60 text-sm leading-relaxed mb-6 flex-grow">
                  {post.excerpt || post.content?.substring(0, 120) + '...'}
                </p>
                <div className="flex items-center justify-between pt-6 border-t border-cafe-brown/10">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <User size={14} className="text-cafe-gold" />
                    <span>{post.author}</span>
                  </div>
                  <Link to={`/blog/${post.slug}`} className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-cafe-gold transition-colors">
                    Read More <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
