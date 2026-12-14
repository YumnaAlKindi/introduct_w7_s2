// Task 3: shortestTitle (Medium)
// Find the post with the shortest title.
//
// - Fetch API + "/posts?_limit=10".
// - Use reduce to find the post with the shortest title. Compare title.length.
// - Log the title and then its length.
//
// Expected result:
// qui est esse
// 12

const API = "https://jsonplaceholder.typicode.com";

// your code

async function shortestTitle(){
    const response = await fetch(APT + "/posts?_limit=10")
    const posts = await response.json()

    const short = posts.reduce((short, post)=>{
        if(post.title.length < short.title.length){return post}
        return best
    })

    console.log(short.title)
    console.log(short.title.length)
    
}

shortestTitle()