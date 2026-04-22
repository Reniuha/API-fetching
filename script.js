// async function getPost() {
//     let response = await fetch('')
//     response = await response.json()
//     console.log(response)
//     console.log(response.userId)
// }

// async function getPosts() {
//     let response = await fetch('https://jsonplaceholder.typicode.com/posts/')
//     response = await response.json()
//     return response
// }


// window.onload = async () => {
//     const posts = await getPosts()
//     posts.map(x => console.log(x.title))
// }

function getUserByID(users, id) {
    return users.find(user => user.id == id);
}



const users = fetch('https://jsonplaceholder.typicode.com/users/')
    .then(res => res.json())
    .then(users => {
        const posts = fetch('https://jsonplaceholder.typicode.com/posts/')
            .then(res => res.json())
            .then(data => {
                const container = document.getElementById('container')
                data.map(x => {
                    const post = document.createElement('div')
                    const title = document.createElement('h3')
                    const desc = document.createElement('p')
                    const name = document.createElement('p')

                    const user = getUserByID(users, x.userId)

                    container.appendChild(post)
                    post.appendChild(title)
                    post.appendChild(desc)
                    post.appendChild(name)

                    title.textContent = x.title
                    desc.textContent = x.body
                    name.textContent = user.name
                })
            })
            .catch(err => console.error(err))
    })
    .catch(err => console.error(err))