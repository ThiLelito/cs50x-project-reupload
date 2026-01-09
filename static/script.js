function createMenuButton() {
    sidebar = document.getElementById("sidebar");

    button = document.createElement("button");
    button.style.margin = "10px";
    button.style.padding = "2px 2px";
    button.style.borderRadius = "20px";
    button.style.position = "fixed";
    button.style.top = "0";
    button.style.zIndex = "5";
    button.id = "menubutton";
    button.innerHTML = "<div class=\"icon\"><i class=\"fa fa-navicon\" style=\"font-size:24px\"></i></div>";

    document.body.appendChild(button);

    document.getElementById("menubutton").addEventListener("click", showSidebar);
}

function screenSize() {
    vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
    sidebar = document.getElementById("sidebar");
    if (vw < 990) {
        sidebar.style.width = "0px";
        ul = document.getElementById("sidebarul");
        ul.style.width = "0px";
        createMenuButton();
    }

    if (window.location.pathname == "/games") {
        setgame(0);
        setGameBar();
    }
}

function showSidebar() {
    vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
    sidebar = document.getElementById("sidebar");
    sidebar.style.width = "250px";
    ul = document.getElementById("sidebarul");
    ul.style.width = vw + "px";

    user = document.getElementById("usericon");
    backbutton = document.createElement("li");
    backbutton.innerHTML = "<a onclick=\"hideSidebar()\"><div class=\"icon\"><i class=\"fa fa-reply\" style=\"font-size:24px\"></i></div><div>Close Menu</div></a>";
    backbutton.id = "mobmenubut";
    ul.insertBefore(backbutton, user);

    div = document.createElement("li");
    div.setAttribute("class", "division");
    div.id = "mobdiv";
    ul.insertBefore(div, user);

    main = document.getElementById("main");
    main.style.overflow = "hidden";
    body = document.getElementById("body");
    body.style.overflow = "hidden";

    document.getElementById("menubutton").remove();
}

function hideSidebar() {
    vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0)
    sidebar = document.getElementById("sidebar");
    sidebar.style.width = "0px";
    ul = document.getElementById("sidebarul");
    ul.style.width = "0px";

    backbutton = document.getElementById("mobmenubut");
    backbutton.remove();

    div = document.getElementById("mobdiv");
    div.remove();

    main = document.getElementById("main");
    main.style.overflow = "auto";
    body = document.getElementById("body");
    body.style.overflow = "auto";

    createMenuButton();
}

/*
        var jogo = {
            "status": "BEATEN/NOT BEATEN",
            "icon": "IMAGEM",
            "title": "TITULO",
            "description": "DESCRIÇÃO",
            "achievements": [{
                "rarity": "COMMON/UNCOMMON/RARE/ULTRARARE",
                "image": "IMAGEM",
                "name": "NOME",
                "condition": "CONDIÇÃO",
                "amount": "QUANTIDADE REQUISITADA"
            }]
        }
*/

var commoncolor = "#b9b9b9";
var uncommoncolor = "#fdb52f";
var rarecolor = "#55c9ff";
var ultrararecolor = "#f304f3";

function getAchievementColor(rarity) {
    if (rarity == "COMMON") {
        return commoncolor;
    }
    else if (rarity == "UNCOMMON") {
        return uncommoncolor;
    }
    else if (rarity == "RARE") {
        return rarecolor;
    }
    else if (rarity == "ULTRARARE") {
        return ultrararecolor;
    }
}

if (window.location.pathname == "/games") {
    var gameselected = 0;
    var gameamount = jogos.length;

    function gameMoveButton(dir) {
        gameshown = document.getElementById("gamelist");
        if (gameshown.style.left == "") {
            gameshown.style.left = "0px"
        }

        move(dir);
        setTimeout(function() { nextgame(dir); }, 500);
    }

    function move(dir) {

        if (dir == "left") {
            gameshown = document.getElementById("gamelist");
            position = "150vh"
            gameshown.style.left = position;
            gameshown.style.transition = "ease-in-out 0.5s";

            if (gameselected - 1 < 0) {
                gameselected = gameamount - 1;
            }
            else {
                gameselected--;
            }
        }
        else if (dir == "right") {
            gameshown = document.getElementById("gamelist");
            position = "-150vh"
            gameshown.style.left = position;
            gameshown.style.transition = "ease-in-out 0.5s";

            if (gameselected + 1 > gameamount - 1) {
                gameselected = 0;
            }
            else {
                gameselected++;
            }
        }
    }

    function nextgame(dir) {
        if (dir == "left") {
            gameshown = document.getElementById("gamelist");
            position = "-150vh"
            gameshown.style.left = position;
        }
        else if (dir == "right") {
            gameshown = document.getElementById("gamelist");
            position = "150vh"
            gameshown.style.left = position;
        }
        gameshown.style.transition = "none 0s";

        setgame(gameselected);
        setTimeout(nextmove, 50);
        setSliderSelectedButton(gameselected);
    }

    function nextmove() {
        gameshown = document.getElementById("gamelist");
        gameshown.style.left = "0vh";
        gameshown.style.transition = "ease-in-out 0.5s";
    }

    function setgame(game) {

        allAch = seeAchievementsInGame(achievements, jogos, game);

        gicon = document.getElementById("gameicon");
        gicon.src = jogos[game].icon;

        gtitle = document.getElementById("gametitle");
        /*
        if (jogos[game].status == "BEATEN") {
            gtitle.innerHTML = jogos[game].title + " <i class=\"fa fa-star\" style=\"color:#fdb52f\"></i>";
        }
        else if (jogos[game].status == "NOT BEATEN") { */
        gtitle.innerText = jogos[game].title;
        //}

        gdescription = document.getElementById("gamedescription");
        gdescription.innerText = jogos[game].description;

        // CALC THE ACH AMOUNTS
        amount = 0;
        completed = 0;
        common = 0;
        uncommon = 0;
        rare = 0;
        ultrarare = 0;
        for (i = 0; i < allAch.length; i++) {
            completed += allAch[i].progress;
            amount += allAch[i].amount;

            if (allAch[i].progress == allAch[i].amount) {
                if (allAch[i].rarity == "COMMON") {
                    common++;
                }
                else if (allAch[i].rarity == "UNCOMMON") {
                    uncommon++;
                }
                else if (allAch[i].rarity == "RARE") {
                    rare++;
                }
                else if (allAch[i].rarity == "ULTRARARE") {
                    ultrarare++;
                }
            }
        }

        barprogress = document.getElementById("barprogress");
        if (allAch.length == 0) {
            barprogress.innerText = "100%";
        }
        else {
            percentsum = 0;
            percentperachievement = 100/allAch.length
            for (j = 0; j < allAch.length; j++) {
                achievementprogress = allAch[j].progress;
                achievementamount = allAch[j].amount;
                percentsum += (achievementprogress/achievementamount)*percentperachievement;
                if (percentsum >= 99.5 && percentsum < 100) {
                    percentsum = 99;
                }
            }
            barprogress.innerText = percentsum.toFixed(0) + "%";
        }
        barprogress.style.width = barprogress.innerText;

        statscommon = document.getElementById("statscommon");
        achvcommon = seeAchievementRarity(allAch, "COMMON")
        statscommon.innerText = common + "/" + achvcommon.length;

        statsuncommon = document.getElementById("statsuncommon");
        achvuncommon = seeAchievementRarity(allAch, "UNCOMMON")
        statsuncommon.innerText = uncommon + "/" + achvuncommon.length;

        statsrare = document.getElementById("statsrare");
        achvrare = seeAchievementRarity(allAch, "RARE")
        statsrare.innerText = rare + "/" + achvrare.length;

        statsultrarare = document.getElementById("statsultrarare");
        achvultrarare = seeAchievementRarity(allAch, "ULTRARARE")
        statsultrarare.innerText = ultrarare + "/" + achvultrarare.length;

        achievementstable = document.getElementById("achievementstable");
        achievementstable.replaceChildren();

        if (allAch.length != 0) {
            for (i = 0; i < allAch.length; i++) {
                ac = document.createElement("div");
                ac.setAttribute("class", "ac");
                ac.setAttribute("id", "ac" + i);
                achievementstable.appendChild(ac);
                ac = document.getElementById("ac" + i);

                /*
                acoptions = document.createElement("div");
                acoptions.setAttribute("class", "acoptions");
                acoptions.setAttribute("id", "acoptions" + i);
                ac.appendChild(acoptions);
                acoptions = document.getElementById("acoptions" + i);

                acedit = document.createElement("a");
                acedit.setAttribute("href", "#");
                acedit.setAttribute("class", "icon");
                acedit.innerHTML = "<i class=\"fa fa-edit\" style=\"font-size:24px; opacity: 50%;\"></i>";
                acoptions.appendChild(acedit);

                acdelete = document.createElement("a");
                acdelete.setAttribute("href", "#");
                acdelete.setAttribute("class", "icon");
                acdelete.innerHTML = "<i class=\"fa fa-trash-o\" style=\"font-size:24px; opacity: 50%;\"></i>";
                acoptions.appendChild(acdelete);
                */

                acrarity = document.createElement("div");
                acrarity.setAttribute("class", "acrarity");
                acrarity.setAttribute("id", "acrarity" + i);
                acrarity.innerHTML = "<i class=\"fa fa-star\" style=\"font-size:32px;color: " + getAchievementColor(allAch[i].rarity) + ";\"></i>";
                ac.appendChild(acrarity);

                acdetails = document.createElement("div");
                acdetails.setAttribute("class", "acdetails");
                acdetails.setAttribute("id", "acdetails" + i);
                ac.appendChild(acdetails);
                acdetails = document.getElementById("acdetails" + i);

                acimg = document.createElement("img");
                acimg.src = allAch[i].image;
                acimg.width = "100";
                acimg.style.borderRadius = "20px";
                if (allAch[i].rarity != "COMMON") {
                    acimg.style.boxShadow = "0px 0px 15px " + getAchievementColor(allAch[i].rarity) + "70";
                }
                acdetails.appendChild(acimg);

                actext = document.createElement("div");
                actext.setAttribute("class", "actext");
                actext.setAttribute("id", "actext" + i);
                acdetails.appendChild(actext);
                actext = document.getElementById("actext" + i);

                ach3 = document.createElement("h3");
                ach3.innerText = allAch[i].name;
                actext.appendChild(ach3);

                acp = document.createElement("p");
                acp.innerText = allAch[i].condition;
                actext.appendChild(acp);

                if (allAch[i].amount == 1) {
                    accheckbox = document.createElement("div");
                    accheckbox.setAttribute("class", "accheckbox");
                    if (allAch[i].progress == 1) {
                        accheckbox.innerHTML = "<a onclick=\"checkAchievement(" + i + ")\" class=\"icon\"><i id=\"accheckbox" + i + "\" class=\"fa fa-check-square-o\" style=\"font-size:20px;\"></i></a>"
                    }
                    else {
                        accheckbox.innerHTML = "<a onclick=\"checkAchievement(" + i + ")\" class=\"icon\"><i id=\"accheckbox" + i + "\" class=\"fa fa-square-o\" style=\"font-size:20px;\"></i></a>"
                    }
                    actext.appendChild(accheckbox);
                }
                else {
                    acprogout = document.createElement("div");
                    acprogout.setAttribute("class", "acprogressbarout");
                    acprogout.setAttribute("id", "acprogressbarout" + i);
                    actext.appendChild(acprogout);
                    acprogout = document.getElementById("acprogressbarout" + i);

                    minus = document.createElement("a");
                    minus.setAttribute("onclick", "setProgress(" + i + ", \"subtract\")");
                    minus.setAttribute("class", "icon");
                    minus.innerHTML = "<i class=\"fa fa-minus\" style=\"font-size:20px;\"></i>";
                    acprogout.appendChild(minus);

                    acprogbar = document.createElement("div");
                    acprogbar.setAttribute("class", "acprogressbar");
                    acprogbar.setAttribute("id", "acprogressbar" + i);
                    acprogout.appendChild(acprogbar);
                    acprogbar = document.getElementById("acprogressbar" + i);

                    acprog = document.createElement("div");
                    acprog.setAttribute("class", "acprogress");
                    acprog.setAttribute("id", "acprogress" + i);
                    acprog.style.width = ((allAch[i].progress / allAch[i].amount) * 100) + "%";
                    acprog.innerHTML = "<p style=\"text-align: center;\">" + allAch[i].progress + "/" + allAch[i].amount + "</p>";
                    acprogbar.appendChild(acprog);

                    plus = document.createElement("a");
                    plus.setAttribute("onclick", "setProgress(" + i + ", \"add\")");
                    plus.setAttribute("class", "icon");
                    plus.innerHTML = "<i class=\"fa fa-plus\" style=\"font-size:20px;\"></i>";
                    acprogout.appendChild(plus);
                }

                if (i < allAch.length - 1) {
                    division = document.createElement("div");
                    division.setAttribute("class", "division");
                    achievementstable.appendChild(division);
                }
            }
        }
        editformid(game);
    }

    function seeAchievementRarity(achievement, rarity) {
        array = [];
        for (i = 0; i < achievement.length; i++) {
            if (achievement[i].rarity == rarity) {
                array.push(achievement[i]);
            }
        }
        return array;
    }

    function setGameBar() {
        slider = document.getElementById("gameamount");

        for (i = 0; i < gameamount; i++) {
            button = document.createElement("button");
            button.setAttribute("onclick", "changeGameFromBar(" + i + ")");
            button.setAttribute("class", "sliderbutton");
            slider.appendChild(button);
        }

        setSliderSelectedButton(0);
    }

    function changeGameFromBar(n) {
        if (n < gameselected) {
            for (i = gameselected; i > n; i--) {
                gameMoveButton("left");
            }
        }
        else if (n > gameselected) {
            for (i = gameselected; i < n; i++) {
                gameMoveButton("right");
            }
        }

        setSliderSelectedButton(n);
    }

    function setSliderSelectedButton(n) {
        sliderbuttons = document.getElementsByClassName("sliderbutton");

        for (i = 0; i < sliderbuttons.length; i++) {
            button = document.createElement("button");
            if (jogos[i].status == "BEATEN") {
                sliderbuttons[i].innerHTML = "<i class=\"fa fa-star\"></i>";
            }
            else if (jogos[i].status == "NOT BEATEN") {
                sliderbuttons[i].innerHTML = "<i class=\"fa fa-circle\"></i>";
            }
        }

        if (jogos[n].status == "BEATEN") {
            sliderbuttons[n].innerHTML = "<i class=\"fa fa-star selected\"></i>";
        }
        else if (jogos[n].status == "NOT BEATEN") {
            sliderbuttons[n].innerHTML = "<i class=\"fa fa-circle selected\"></i>";
        }
    }

    function checkAchievement(n) {
        button = document.getElementById("accheckbox" + n);

        if (button.classList.contains("fa-square-o")) {
            button.setAttribute("class", "fa fa-check-square-o");
            button.style.transform = "translateX(1.333px)";
            setProgress(n, "add");
        }
        else if (button.classList.contains("fa-check-square-o")) {
            button.setAttribute("class", "fa fa-square-o");
            button.style.transform = "translateX(0px)";
            setProgress(n, "subtract");
        }
    }

    function seeAchievementsInGame(achievements, jogos, gs) {
        array = [];
        for (i = 0; i < achievements.length; i++) {
            if (achievements[i].uuid_game == jogos[gs].uuid_game) {
                array.push(achievements[i]);
            }
        }
        return array;
    }

    /* function addAchievement() {
        achievementstable = document.getElementById("achievementstable");

        acadd = document.createElement("form");
        acadd.setAttribute("class", "ac");
        acadd.setAttribute("action", "/addachievement");
        acadd.setAttribute("method", "post");
        acadd.setAttribute("enctype", "multipart/form-data");
        acadd.setAttribute("id", "ac");
        achievementstable.insertBefore(acadd, add);
        acadd = document.getElementById("ac");

        acoptions = document.createElement("div");
        acoptions.setAttribute("class", "acoptions");
        acoptions.setAttribute("id", "acoptions");
        acadd.appendChild(acoptions);
        acoptions = document.getElementById("acoptions");

        accheck = document.createElement("button");
        accheck.setAttribute("type", "submit");
        accheck.setAttribute("class", "plusminus");
        accheck.innerHTML = "<i class=\"fa fa-check\" style=\"font-size:24px;\"></i>";
        acoptions.appendChild(accheck);

        accancel = document.createElement("a");
        accancel.setAttribute("onclick", "removeAddAchievement()");
        accancel.setAttribute("class", "icon");
        accancel.innerHTML = "<i class=\"fa fa-times\" style=\"font-size:24px;\"></i>";
        acoptions.appendChild(accancel);

        acrarity = document.createElement("div");
        acrarity.setAttribute("class", "acrarity");
        acrarity.setAttribute("id", "acrarity");
        acrarity.innerHTML = "<i class=\"fa fa-star\" id=\"acraritypreview\" style=\"font-size:32px;color: #b9b9b9;\"></i>";
        acadd.appendChild(acrarity);
        acrarity = document.getElementById("acrarity");

        acselect = document.createElement("select");
        acselect.style.maxWidth = "32px";
        acselect.setAttribute("id", "acrarityselect");
        acselect.setAttribute("name", "acrarityselect");
        acselect.innerHTML = "<option disabled selected></option>";
        for (i = 0; i < rarities.length; i++) {
            acselect.innerHTML += "<option value=\"" + rarities[i] + "\">" + rarities[i] + "</option>";
        }
        acselect.setAttribute("onchange", "rarityPreview(event)");
        acrarity.appendChild(acselect);

        acdetails = document.createElement("div");
        acdetails.setAttribute("class", "acdetails");
        acdetails.setAttribute("id", "acdetails");
        acadd.appendChild(acdetails);
        acdetails = document.getElementById("acdetails");

        acimg = document.createElement("div");
        acimg.setAttribute("class", "acimg");
        acimg.setAttribute("id", "acimg");
        acdetails.appendChild(acimg);
        acimg = document.getElementById("acimg");

        acimglabel = document.createElement("label");
        acimglabel.setAttribute("for", "acimginput");
        acimglabel.style.backgroundColor = "black";
        acimglabel.style.display = "inline-block";
        acimglabel.style.borderRadius = "20px";
        acimglabel.style.height = "100px";
        acimglabel.setAttribute("id", "acimglabel");
        acimg.appendChild(acimglabel);
        acimglabel = document.getElementById("acimglabel");

        acaddimg = document.createElement("img");
        acaddimg.src = "/static/images/default/default.png";
        acaddimg.width = "100";
        acaddimg.height = "100";
        acaddimg.style.borderRadius = "20px";
        acaddimg.setAttribute("id", "acaddimg");
        acimglabel.appendChild(acaddimg);

        acimginput = document.createElement("input");
        acimginput.setAttribute("id", "acimginput");
        acimginput.setAttribute("name", "acimginput");
        acimginput.setAttribute("onchange", "loadFile(event)");
        acimginput.type = "file";
        acimginput.accept = "image/png, image/jpg, image/jpeg";
        acimg.appendChild(acimginput);

        actext = document.createElement("div");
        actext.setAttribute("class", "actext");
        actext.setAttribute("id", "actext");
        acdetails.appendChild(actext);
        actext = document.getElementById("actext");

        actitle = document.createElement("div");
        actitle.innerHTML = "<label for=\"title\">Title:</label>";
        actitle.innerHTML += "<input type=\"text\" id=\"title\" name=\"title\">";
        actext.appendChild(actitle);

        acdesc = document.createElement("div");
        acdesc.innerHTML = "<label for=\"description\">Description:</label>";
        acdesc.innerHTML += "<input type=\"text\" id=\"description\" name=\"description\">";
        actext.appendChild(acdesc);

        acamount = document.createElement("div");
        acamount.innerHTML = "<label for=\"amount\">Amount:</label>";
        acamount.innerHTML += "<input type=\"number\" min=\"1\" id=\"amount\" name=\"amount\">";
        actext.appendChild(acamount);

        acgame = document.createElement("div");
        acamount.innerHTML += "<input type=\"hidden\" value=\"" + jogos[gameselected].uuid_game + "\" id=\"game\" name=\"game\">";
        actext.appendChild(acamount);

        division = document.createElement("div");
        division.setAttribute("class", "division newacdiv");
        achievementstable.insertBefore(division, add);

        add.setAttribute("onclick", "");
    }

    var loadFile = function(event) {
        var output = document.getElementById('acaddimg');
        output.src = URL.createObjectURL(event.target.files[0]);
        output.onload = function() {
            URL.revokeObjectURL(output.src) // free memory
        }
    };

    var rarityPreview = function(event) {
        var output = document.getElementById('acraritypreview');
        output.style.color = getAchievementColor(event.target.value);
    };

    function removeAddAchievement() {
        newac = document.getElementsByClassName("newachievement")[0];
        newac.replaceChildren();
        newac.remove();

        newacdiv = document.getElementsByClassName("newacdiv")[0];
        newacdiv.remove();

        add = document.getElementById("addachievement");
        add.setAttribute("onclick", "addAchievement()");
    } */

    function setProgress(index, type) {
        allAch = seeAchievementsInGame(achievements, jogos, gameselected);

        progbar = document.getElementById("acprogress" + index);

        if (type == "subtract") {
            if (allAch[index].progress > 0) {
                allAch[index].progress--;
            }
        }
        else if (type == "add") {
            if (allAch[index].progress < allAch[index].amount) {
                allAch[index].progress++;
            }
        }

        if (allAch[index].amount > 1) {
            progbar.style.width = ((allAch[index].progress / allAch[index].amount) * 100) + "%";
            progbar.innerHTML = "<p style=\"text-align: center;\">" + allAch[index].progress + "/" + allAch[index].amount + "</p>";
        }

        setGameProgress(allAch);
    }

    function setGameProgress(allAch) {
        // CALC THE ACH AMOUNTS
        amount = 0;
        completed = 0;
        common = 0;
        uncommon = 0;
        rare = 0;
        ultrarare = 0;
        for (i = 0; i < allAch.length; i++) {
            completed += allAch[i].progress;
            amount += allAch[i].amount;

            if (allAch[i].progress == allAch[i].amount) {
                if (allAch[i].rarity == "COMMON") {
                    common++;
                }
                else if (allAch[i].rarity == "UNCOMMON") {
                    uncommon++;
                }
                else if (allAch[i].rarity == "RARE") {
                    rare++;
                }
                else if (allAch[i].rarity == "ULTRARARE") {
                    ultrarare++;
                }
            }
        }

        barprogress = document.getElementById("barprogress");
        if (allAch.length == 0) {
            barprogress.innerText = "100%";
        }
        else {
            percentsum = 0;
            percentperachievement = 100/allAch.length
            for (j = 0; j < allAch.length; j++) {
                achievementprogress = allAch[j].progress;
                achievementamount = allAch[j].amount;
                percentsum += (achievementprogress/achievementamount)*percentperachievement;
                if (percentsum >= 99.5 && percentsum < 100) {
                    percentsum = 99;
                }
            }
            barprogress.innerText = percentsum.toFixed(0) + "%";
        }
        barprogress.style.width = barprogress.innerText;

        statscommon = document.getElementById("statscommon");
        achvcommon = seeAchievementRarity(allAch, "COMMON")
        statscommon.innerText = common + "/" + achvcommon.length;

        statsuncommon = document.getElementById("statsuncommon");
        achvuncommon = seeAchievementRarity(allAch, "UNCOMMON")
        statsuncommon.innerText = uncommon + "/" + achvuncommon.length;

        statsrare = document.getElementById("statsrare");
        achvrare = seeAchievementRarity(allAch, "RARE")
        statsrare.innerText = rare + "/" + achvrare.length;

        statsultrarare = document.getElementById("statsultrarare");
        achvultrarare = seeAchievementRarity(allAch, "ULTRARARE")
        statsultrarare.innerText = ultrarare + "/" + achvultrarare.length;


        sliderbuttons = document.getElementsByClassName("sliderbutton");
        gtitle = document.getElementById("gametitle");
        // VERIFY IF GAME IS 100%ed
        if (barprogress.innerText == "100%") {
            jogos[gameselected].status = "BEATEN";
            sliderbuttons[gameselected].innerHTML = "<i class=\"fa fa-star selected\"></i>";
            // gtitle.innerHTML = jogos[gameselected].title + " <i class=\"fa fa-star\" style=\"color:#fdb52f\"></i>";
        }
        else {
            jogos[gameselected].status = "NOT BEATEN";
            sliderbuttons[gameselected].innerHTML = "<i class=\"fa fa-circle selected\"></i>";
            // gtitle.innerText = jogos[gameselected].title;
        }

        savedata();
    }

    function savedata() {
        info = document.createElement("input");
        info.setAttribute("type", "hidden");
        info.setAttribute("value", jogos);
        info.setAttribute("id", "hiddensave1");
        document.body.appendChild(info);

        info = document.createElement("input");
        info.setAttribute("type", "hidden");
        info.setAttribute("value", achievements);
        info.setAttribute("id", "hiddensave2");
        document.body.appendChild(info);

        allAch = seeAchievementsInGame(achievements, jogos, gameselected);

        conteudo = [jogos[gameselected], allAch]

        fetch('/savedata', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ data: conteudo })
        })
            .then(response => response.text())
            .catch(error => {
                console.error('Error:', error);
        });

        excl = document.getElementById("hiddensave1");
        excl.remove()

        excl = document.getElementById("hiddensave2");
        excl.remove()
    }
}

var loadFile = function(event) {
    var output = document.getElementById('gameImagePreview');
    output.src = URL.createObjectURL(event.target.files[0]);
    output.onload = function() {
        URL.revokeObjectURL(output.src) // free memory
    }
};

var loadAchievementImage = function(event, n) {
    var image = document.getElementById('previewAchImage' + n);
    image.src = URL.createObjectURL(event.target.files[0]);
    image.onload = function() {
        URL.revokeObjectURL(image.src) // free memory
    }
};

function setNewAchievementRarity(chosen, rarity, n) {
    for (i = 1; i <= 4; i++) {
        rarityCheck = document.getElementById("ach" + n + "rarity" + i);
        rarityCheck.setAttribute("class", "fa fa-square-o");
    }

    rarityCheck = document.getElementById("ach" + n + "rarity" + chosen);
    rarityCheck.setAttribute("class", "fa fa-check-square-o");

    prevImg = document.getElementById('previewAchImage' + n);
    if (chosen != 1) {
        prevImg.style.boxShadow = "0px 0px 15px " + getAchievementColor(rarity) + "50";
    }
    else {
        prevImg.style.boxShadow = "0px 0px 0px #00000000";
    }

    hidden = document.getElementById("ach" + n + "rarity");
    hidden.value = rarity;
}

amount = document.getElementsByClassName("newachievement").length;

function newAchievement() {
    table = document.getElementById("newgameachievements");
    amount++;

    // Adds the achievement
    achievement = document.createElement("div");
    achievement.setAttribute("class", "newachievement");
    achievement.setAttribute("id", "newachievement" + amount);
    table.insertBefore(achievement, document.getElementById("addbutton"));

    division = document.createElement("div");
    division.setAttribute("class", "division");
    division.setAttribute("id", "newdivision" + amount);
    table.insertBefore(division, document.getElementById("addbutton"));

    // Select Achivement
    achievement = document.getElementById("newachievement" + amount);

    // Adds option
    options = document.createElement("div");
    options.setAttribute("class", "newachievementoptions");
    options.innerHTML = "<a onclick=\"removeAchievement(" + amount + ")\"><i class=\"fa fa-trash\" style=\"font-size:20px;\"></i></a>";
    achievement.appendChild(options);

    // Adds image
    image = document.createElement("div");
    image.setAttribute("class", "newachievementimage");
    image.innerHTML = "<label for=\"achImage" + amount + "\"  class=\"labelImg\"><img id=\"previewAchImage" + amount + "\" src=\"/static/images/default/default.png\"></label>";
    image.innerHTML += "<input type=\"file\" id=\"achImage" + amount + "\" name=\"achImage" + amount + "\" accept=\"image/png, image/jpg, image/jpeg\" style=\"display: none;\" onchange=\"loadAchievementImage(event, " + amount + ")\">"
    achievement.appendChild(image);

    // Adds Rarity Chooser
    rarities = document.createElement("div");
    rarities.setAttribute("class", "newachievementchooserarity");
    rarities.setAttribute("id", "newrarities" + amount);
    achievement.appendChild(rarities);

    rarities = document.getElementById("newrarities" + amount);

    rarity1 = document.createElement("div");
    rarity1.setAttribute("class", "newachievementrarity");
    rarity1.innerHTML = "<i class=\"fa fa fa-star\" style=\"font-size:20px; color:#b9b9b9\"></i>";
    rarity1.innerHTML += "<a onclick=\"setNewAchievementRarity(1, 'COMMON', " + amount + ")\"><i class=\"fa fa-check-square-o\" style=\"font-size:20px;\" id=\"ach" + amount + "rarity1\"></i></a>"
    rarities.appendChild(rarity1);

    rarity2 = document.createElement("div");
    rarity2.setAttribute("class", "newachievementrarity");
    rarity2.innerHTML = "<i class=\"fa fa fa-star\" style=\"font-size:20px; color:#fdb52f\"></i>";
    rarity2.innerHTML += "<a onclick=\"setNewAchievementRarity(2, 'UNCOMMON', " + amount + ")\"><i class=\"fa fa-square-o\" style=\"font-size:20px;\" id=\"ach" + amount + "rarity2\"></i></a>"
    rarities.appendChild(rarity2);

    rarity3 = document.createElement("div");
    rarity3.setAttribute("class", "newachievementrarity");
    rarity3.innerHTML = "<i class=\"fa fa fa-star\" style=\"font-size:20px; color:#55c9ff\"></i>";
    rarity3.innerHTML += "<a onclick=\"setNewAchievementRarity(3, 'RARE', " + amount + ")\"><i class=\"fa fa-square-o\" style=\"font-size:20px;\" id=\"ach" + amount + "rarity3\"></i></a>"
    rarities.appendChild(rarity3);

    rarity4 = document.createElement("div");
    rarity4.setAttribute("class", "newachievementrarity");
    rarity4.innerHTML = "<i class=\"fa fa fa-star\" style=\"font-size:20px; color:#f304f3\"></i>";
    rarity4.innerHTML += "<a onclick=\"setNewAchievementRarity(4, 'ULTRARARE', " + amount + ")\"><i class=\"fa fa-square-o\" style=\"font-size:20px;\" id=\"ach" + amount + "rarity4\"></i></a>"
    rarities.appendChild(rarity4);

    // Creates text input
    text = document.createElement("div");
    text.setAttribute("class", "newachievementtext");
    text.innerHTML = "<input type=\"text\" class=\"newachievementinput\" placeholder=\"Name\" id=\"achtitle" + amount + "\">";
    text.innerHTML += "<textarea class=\"newachievementinput\" placeholder=\"Condition\" id=\"achcondition" + amount + "\"></textarea>";
    text.innerHTML += "<input type=\"number\" class=\"newachievementinput\" placeholder=\"Goal\" min=1 id=\"achgoal" + amount + "\">";
    achievement.appendChild(text);

    hiddeninput = document.createElement("input");
    hiddeninput.setAttribute("id", "ach" + amount + "rarity");
    hiddeninput.setAttribute("type", "hidden");
    hiddeninput.setAttribute("value", "COMMON");
    achievement.appendChild(hiddeninput);

    hiddeninput = document.createElement("input");
    hiddeninput.setAttribute("id", "ach" + amount + "id");
    hiddeninput.setAttribute("type", "hidden");
    hiddeninput.setAttribute("value", freeid);
    hiddeninput.setAttribute("class", "achids");
    achievement.appendChild(hiddeninput);

    freeid++;
}

function removeAchievement(n) {
    achievements = Array.from(document.getElementsByClassName("newachievement"));
    achievement = document.getElementById("newachievement" + n);
    division = document.getElementById("newdivision" + n);;

    division.remove();
    achievement.remove();
}

function saveNewGame() {
    oJogo = gameData();

    fetch('/savenewgame', {
        method: 'POST',
        body: oJogo,
        action: '/games'
    })
    .then((response)=>{
        if(response.redirected){
            window.location.href = response.url;
        }
    })
    .catch(function(e){

    });
}

function editformid(game) {
    form = document.getElementById("hiddenedit");
    form.value = jogos[game].uuid_game;
}

function saveEditedGame() {
    oJogo = gameData();

    oJogo.append('gameid', document.getElementById("gameid").value);

    achamount = document.getElementsByClassName("newachievement").length;
    achs = document.getElementsByClassName("achids")
    achids = [];
    for (i = 0; i < achs.length; i++) {
        achids.push(achs[i].value)
    }
    var ids = {"achids" : achids}

    oJogo.append('achids', JSON.stringify(ids));

    fetch('/saveeditedgame', {
        method: 'POST',
        body: oJogo,
        action: '/games'
    })
    .then((response)=>{
        if(response.redirected){
            window.location.href = response.url;
        }
    })
    .catch(function(e){

    });
}

function gameData() {
/*
    var jogo = {
        "status": "BEATEN/NOT BEATEN",
        "icon": "IMAGEM",
        "title": "TITULO",
        "description": "DESCRIÇÃO",
        "achievements": [{
            "rarity": "COMMON/UNCOMMON/RARE/ULTRARARE",
            "image": "IMAGEM",
            "name": "NOME",
            "condition": "CONDIÇÃO",
            "amount": "QUANTIDADE REQUISITADA"
        }]
    }
    */

    let oJogo = new FormData();

    if (document.getElementById("gameImage").files.length != 0) {
        sgicon = document.getElementById("gameImage").files[0];
        oJogo.append('icon', sgicon);
    }
    sgtitle = document.getElementById("gameTitle").value;
    sgdescription = document.getElementById("gameDescription").value;

    sgnewachievements = [];
    sgnewachid = [];
    sgnewach = Array.from(document.getElementsByClassName("newachievement"));
    for (i = 0; i < sgnewach.length; i++) {
        sgnewachid[i] = sgnewach[i].id;
        sgnewachid[i] = sgnewachid[i].substr(sgnewachid[i].length - 1)

        sgrarity = document.getElementById("ach" + sgnewachid[i] + "rarity").value;
        if (document.getElementById("achImage" + sgnewachid[i]).files.length != 0) {
            sgimage = document.getElementById("achImage" + sgnewachid[i]).files[0];
        }
        else {
            sgimage = document.getElementById("previewAchImage" + sgnewachid[i]).src;
        }
        oJogo.append('image' + i, sgimage);
        sgname = document.getElementById("achtitle" + sgnewachid[i]).value;
        sgcondition = document.getElementById("achcondition" + sgnewachid[i]).value;
        sgamount = document.getElementById("achgoal" + sgnewachid[i]).value;
        if (sgamount == "") {
            sgamount = 1;
        }

        sgid = document.getElementById("ach" + sgnewachid[i] + "id").value;

        sgachievement = {
            "rarity": sgrarity,
            "name": sgname,
            "condition": sgcondition,
            "amount": sgamount,
            "id": sgid
        };

        sgnewachievements.push(sgachievement);
    }

    sgjogo = {
        "title": sgtitle,
        "description": sgdescription,
        "achievements": sgnewachievements
    }

    oJogo.append('sgjogo', JSON.stringify(sgjogo));

    return oJogo;
}

// TODO: Selected game arrows to switch games
// TODO: Clickable buttons and reactive to game achievement%
// TODO: Edit functionality

function changepfp() {
    if (document.getElementById("pfpImage").files.length != 0) {
        let pfp = new FormData();
        image = document.getElementById("pfpImage").files[0];
        pfp.append('image', image);

        fetch('/savenewpfp', {
            method: 'POST',
            body: pfp,
            action: '/user'
        })
        .then((response)=>{
            if(response.redirected){
                window.location.href = response.url;
            }
        })
        .catch(function(e){

        });
    }
}

function deleteGame() {
    console.log("Deletado!");

    let oJogo = new FormData();

    oJogo.append('gameid', document.getElementById("gameid").value);

    fetch('/deletegame', {
        method: 'POST',
        body: oJogo,
        action: '/games'
    })
    .then((response)=>{
        if(response.redirected){
            window.location.href = response.url;
        }
    })
    .catch(function(e){

    });
}