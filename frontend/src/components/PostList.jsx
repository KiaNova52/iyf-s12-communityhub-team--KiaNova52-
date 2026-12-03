import PostCard from "./PostCard";

function PostList() {
  const posts = [
    {
      title: "Getting Started with Scholarships",
      excerpt: "Learn how to find scholarship opportunities in Kenya.",
      author: "Amina Otieno",
      date: "November 30, 2026",
    },
    {
      title: "How to Apply for Bursaries",
      excerpt: "Discover the documents needed when applying for bursaries.",
      author: "Brian Kamau",
      date: "November 30, 2026",
    },
  ];

  return (
    <div>
      {posts.map((post, index) => (
        <PostCard key={index} {...post} />
      ))}
    </div>
  );
}

export default PostList;