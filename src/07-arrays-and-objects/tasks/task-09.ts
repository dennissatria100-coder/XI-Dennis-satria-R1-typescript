/**
 * A social media platform stores posts.
 * Tasks:
 * 1. Find post that containing "typescript"!
 * 2. Find post that containing "nestjs"!
 * 3. Find the post with highest number of likes!
 * 4. Calculate the total of likes!
 */

/**
 */
const posts = [
  {
    author: "Andi",
    content: "Learning TypeScript #typescript #programming",
    hashtags: ["typescript", "programming"],
    likes: 120,
  },
  {
    author: "Budi",
    content: "My first NestJS project #nestjs #typescript",
    hashtags: ["nestjs", "typescript"],
    likes: 250,
  },
  {
    author: "Citra",
    content: "Frontend development #nextjs #react",
    hashtags: ["nextjs", "react"],
    likes: 180,
  },
  {
    author: "Deni",
    content: "Backend with NestJS #nestjs #backend",
    hashtags: ["nestjs", "backend"],
    likes: 300,
  },
];


// 1. Mencari post yang mengandung hashtag "typescript"
const typescriptPost = posts.filter(post =>
  post.hashtags.includes("typescript")
);

console.log("1. Post containing typescript:");
console.log(typescriptPost);


// 2. Mencari post yang mengandung hashtag "nestjs"
const nestjsPost = posts.filter(post =>
  post.hashtags.includes("nestjs")
);

console.log("\n2. Post containing nestjs:");
console.log(nestjsPost);


// 3. Mencari post dengan jumlah likes paling tinggi
const highestLikesPost = posts.reduce(
  (highest, post) => {
    if (post.likes > highest.likes) {
      return post;
    }

    return highest;
  }
);

console.log("\n3. Post with highest likes:");
console.log(highestLikesPost);


// 4. Menghitung total seluruh likes
const totalLikes = posts.reduce(
  (total, post) => total + post.likes,
  0
);

console.log("\n4. Total likes:");
console.log(totalLikes);
