let allUser = [];

while (true) {
    let command = prompt("Чтобы добавить add,Имя     Чтобы удалить del,Имя     Чтобы остановить alert напишите stop");

    if (command == "stop") {
        console.log("Финальный массив:", allUser);
        break;
    }

    let s = command.split(",");
    let t1 = s[0].trim();
    let t2 = s[1]?.trim();

    if (t1 === "add" && t2) {
        allUser.push(t2);
        console.log("Добавлено:", t2);
        console.log(allUser);
    } 
    else if (t1 === "del" && t2) {
        let index = allUser.indexOf(t2);

        if (index !== -1) {
            allUser.splice(index, 1);
            console.log("Удалено:", t2);
        }

        console.log(allUser);
    }
}