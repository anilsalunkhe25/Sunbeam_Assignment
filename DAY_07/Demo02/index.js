// async fn 

async function displayMessage() {
    console.log("displaying message...")

    await new Promise(resolve => setTimeout(resolve, 5000)) // simulate time taking work
    console.log("displayed message...") 
}

console.log("before displayMessage()...")
displayMessage()
console.log("after displayMessage()...")