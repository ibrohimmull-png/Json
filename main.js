async function getComments() {
    let list  = document.createElement('div')
    list.classList.add('list')
    try {
        let data = await fetch('https://jsonplaceholder.typicode.com/comments')
        let res = await data.json()
        res.forEach((item) => {
            let { name, email, body } = item
            let h2 = document.createElement('h2')
            let p  = document.createElement('p')
            let a  = document.createElement('a')
            let box = document.createElement('div')
            
            box.classList.add('box')
            
            h2.textContent = `Имя:${name}`
            p.textContent  = `Почта:${email}` 
            a.textContent = body
            a.href = body
            
            box.append(h2,p,a)
            list.append(box)
        })
        document.body.append(list)
    } catch (error) {
        console.log(error);
    }
}
getComments()