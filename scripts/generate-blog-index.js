const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const { glob } = require('glob');

const blogsDir = path.join(__dirname, '../src/assets/blogs');

async function generateIndex() {
  const files = await glob('*.md', { cwd: blogsDir });

  const posts = files.map(file => {
    const raw = fs.readFileSync(path.join(blogsDir, file), 'utf-8');
    const { data } = matter(raw);
    const slug = file.replace('.md', '');

    return {
      slug,
      title: data.title,
      date: data.date,
      description: data.description
    };
  });

  posts.sort((a, b) => new Date(b.date) - new Date(a.date));

  fs.writeFileSync(
    path.join(blogsDir, 'index.json'),
    JSON.stringify(posts, null, 2)
  );

  console.log(`Generated index.json with ${posts.length} posts`);
}

generateIndex();
