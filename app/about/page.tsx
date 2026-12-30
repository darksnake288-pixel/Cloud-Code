export default async function About(){
    await new Promise((resolve) => setTimeout(resolve, 2000));
    return(
        <div>
            <h1>About</h1>
        </div>
    )
}