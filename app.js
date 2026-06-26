function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    hours = hours < 10 ? '0' + hours : hours;
    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;
    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
    let day = now.getDate();
    let month = now.getMonth() + 1;
    const year = now.getFullYear();

    day = day < 10 ? '0' + day : day;
    month = month < 10 ? '0' + month : month;
    document.getElementById('date').textContent = `${day}.${month}.${year}`;
}
setInterval(updateClock, 1000); 
updateClock();



// let bilolmazgi = document.getElementById('bilol')
// bilolmazgi.textContent = "Biloljonka"

// setInterval(()=>{
//     bilolmazgi.textContent = 'BilolJonka'
// },1000)

// let name = ["Bilol", 'Hudoyor', 'Sirojiddin', 'Yusuf']
// name.pop()
// console.log(name);
