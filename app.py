import os

from cs50 import SQL
from flask import Flask, flash, redirect, render_template, request, session, url_for
from flask_session import Session
from tempfile import mkdtemp
from werkzeug.security import check_password_hash, generate_password_hash
from werkzeug.utils import secure_filename
import json
import uuid
from datetime import datetime
import time

# seed the pseudorandom number generator
import random

from helpers import login_required, apology, apology2

app = Flask(__name__)

# Configure session to use filesystem (instead of signed cookies)
app.config["SESSION_PERMANENT"] = False
app.config["SESSION_TYPE"] = "filesystem"
Session(app)

# Configure CS50 Library to use SQLite database
db = SQL("sqlite:///customachievements.db")

@app.after_request
def after_request(response):
    """Ensure responses aren't cached"""
    response.headers["Cache-Control"] = "no-cache, no-store, must-revalidate"
    response.headers["Expires"] = 0
    response.headers["Pragma"] = "no-cache"
    return response

@app.route("/", methods=["GET", "POST"])
def index():
    logo, bg = randombanner()
    return render_template("index.html", logo=logo, bg=bg)

@app.route("/login", methods=["GET", "POST"])
def login():
    """Log user in"""

    # Forget any user_id
    session.clear()

    # User reached route via POST (as by submitting a form via POST)
    if request.method == "POST":

        # Ensure username was submitted
        if not request.form.get("userlogin"):
            return apology("must provide username", 400)

        # Ensure password was submitted
        elif not request.form.get("passlogin"):
            return apology("must provide password", 400)

        # Query database for username
        rows = db.execute("SELECT * FROM users WHERE username = ?", request.form.get("userlogin"))

        # Ensure username exists and password is correct
        if len(rows) != 1 or not check_password_hash(rows[0]["password"], request.form.get("passlogin")):
            return apology("invalid username and/or password", 400)

        # Remember which user has logged in
        session["user_id"] = rows[0]["uuid"]

        # Redirect user to home page
        return redirect("/")

    # User reached route via GET (as by clicking a link or via redirect)
    else:
        return render_template("login.html")

@app.route("/register", methods=["GET", "POST"])
def register():
    """Register user"""
    if request.method == "POST":
        # Faz a mágica e gg
        username = request.form.get("userregister")
        dbusername = db.execute("SELECT * FROM users WHERE username = ?", username)

        email = request.form.get("emailregister")
        dbemail = db.execute("SELECT * FROM users WHERE email = ?", email)

        # Ensure username was submitted
        if not request.form.get("userregister"):
            return apology("must provide username", 400)

        elif len(username) < 8:
            return apology("username must be at least 8 characters", 400)

        elif len(dbusername) != 0:
            return apology("username already exists", 400)

        # Ensure email was submitted
        elif not request.form.get("emailregister"):
            return apology("must provide email", 400)

        elif len(dbemail) != 0:
            return apology("email already exists", 400)

        # Ensure password was submitted
        elif not request.form.get("passregister"):
            return apology("must provide password", 400)

        elif len(request.form.get("passregister")) < 8:
            return apology("password must be at least 8 characters", 400)

        elif request.form.get("passregister") != request.form.get("repassregister"):
            return apology("the passwords do not match", 400)

        hash = generate_password_hash(request.form.get("passregister"), method='pbkdf2:sha256', salt_length=8)

        db.execute("INSERT INTO users (username, password, email) VALUES(?, ?, ?)", username, hash, email)

        return redirect("/login")

    else:
        return render_template("register.html")

@app.route("/logout")
def logout():
    """Log user out"""

    # Forget any user_id
    session.clear()

    # Redirect user to login form
    return redirect("/")

def randombanner():
    banners = ["amongus", "zeldabreathofthewild", "cuphead", "csgo", "darksouls", "whatremains", "fortnite", "geometrydash", "gta", "hollowknight", "minecraft", "mariokartwii", "newsupermariobros", "overcooked", "overwatch", "terraria", "undertale", "valorant"]
    banner = random.choice(banners)
    bannerlogo = "/static/images/logos/" + banner + ".png"
    bannerbg = "/static/images/backgrounds/" + banner + ".png"

    return bannerlogo, bannerbg

RARITIES = [
    "COMMON",
    "UNCOMMON",
    "RARE",
    "ULTRARARE"
]

@app.route("/games", methods=["GET", "POST"])
@login_required
def games():

    gamelist = db.execute("SELECT * FROM games WHERE uuid_owner = ?", session["user_id"])
    if not gamelist:
        return redirect("/addgame")

    achievementlist = db.execute("SELECT * FROM achievements WHERE uuid_owner = ?", session["user_id"])

    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    if not achievementlist:
        achievementlist = []

    return render_template("dashboardgames.html", games = gamelist, username = username, userpfp = pfp, achievements = achievementlist, rarities = RARITIES)

"""
@app.route("/addachievement", methods=["POST"])
@login_required
def addachievement():
    img = request.files["acimginput"]
    if img:
        filename = secure_filename(img.filename)
        img.save(os.path.join('static', 'images', 'achievements', filename))
        imgr = "/static/images/achievements/" + filename
    else:
        imgr = "/static/images/default/default.png"

    rarity = request.form.get("acrarityselect")
    if rarity not in RARITIES:
        rarity = "COMMON"

    title = request.form.get("title")
    if not title:
        title = "Unnamed Achievement"

    title = title[:50]

    desc = request.form.get("description")
    if not desc:
        desc = "Achievement Without Description"

    desc = desc[:50]

    number = request.form.get("amount")
    if number != '':
        required = int(number)
        if required <= 0:
            required = 1
        elif required > 1000000000:
            required = 1000000000
    elif number == '':
        required = 1

    gameid = request.form.get("game")

    db.execute("INSERT INTO achievements (uuid_owner, uuid_game, rarity, name, condition, image, amount, progress) VALUES(?, ?, ?, ?, ?, ?, ?, ?)", session["user_id"], gameid, rarity, title, desc, imgr, required, 0)

    return redirect("/games")
"""

@app.route("/savedata", methods=["POST"])
@login_required
def savedata():

    conteudo = request.json['data']

    jogos = conteudo[0]
    achievements = conteudo[1]

    db.execute("UPDATE games SET status = ?, title = ?, description = ?, icon = ? WHERE uuid_game = ?", jogos['status'], jogos['title'], jogos['description'], jogos['icon'], jogos['uuid_game'])

    for x in range(len(achievements)):
        db.execute("UPDATE achievements SET rarity = ?, name = ?, condition = ?, image = ?, amount = ?, progress = ? WHERE uuid_achievement = ?", achievements[x]['rarity'], achievements[x]['name'], achievements[x]['condition'], achievements[x]['image'], achievements[x]['amount'], achievements[x]['progress'], achievements[x]['uuid_achievement'])

    return str("success")

@app.route("/addgame", methods=["GET"])
@login_required
def addgame():

    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    freeid = db.execute("SELECT MAX(uuid_achievement) FROM achievements ORDER BY uuid_achievement DESC")[0]['MAX(uuid_achievement)']
    if freeid == None:
        freeid = 1
    else:
        freeid += 1

    return render_template("dashboardnewgame.html", username = username, userpfp = pfp, freeid = freeid)

@app.route("/savenewgame", methods=["POST"])
@login_required
def savenewgame():

    newgame = json.loads(request.form['sgjogo'])

    if 'icon' in request.files:
        gameimg = request.files['icon']
        filename = str(uuid.uuid4()) + '.png'
        gameimg.save(os.path.join('static', 'images', 'gameicons', filename))
        gameimgr = "/static/images/gameicons/" + filename
    else:
        gameimgr = "/static/images/default/default.png"

    gametitle = newgame['title']
    if gametitle == '':
        gametitle = "Unnamed Game"

    gametitle = gametitle[:50]

    gamedescription = newgame['description']
    if not gamedescription:
        gamedescription = "Game Without Description"

    db.execute("INSERT INTO games (uuid_owner, title, description, icon) VALUES(?, ?, ?, ?)", session['user_id'], gametitle, gamedescription, gameimgr)

    game = db.execute("SELECT uuid_game FROM games WHERE uuid_owner = ? ORDER BY uuid_game DESC LIMIT 1", session['user_id'])

    if newgame['achievements'] != []:
        for x in range(len(newgame['achievements'])):
            texto = "image" + str(x)
            if texto in request.files:
                achimg = request.files[texto]
                filename = str(uuid.uuid4()) + '.png'
                achimg.save(os.path.join('static', 'images', 'achievements', filename))
                achimgr = "/static/images/achievements/" + filename
            else:
                achimgr = "/static/images/default/default.png"

            achname = newgame['achievements'][x]['name']
            if achname == '':
                achname = "Unnamed Achievement"

            achname = achname[:50]

            achcondition = newgame['achievements'][x]['condition']
            if not achcondition:
                achcondition = "Achievement Without Condition"

            achrarity = newgame['achievements'][x]['rarity']
            if achrarity not in RARITIES:
                achrarity = "COMMON"

            achamount = int(newgame['achievements'][x]['amount'])
            if achamount < 1:
                achamount = 1

            db.execute("INSERT INTO achievements (uuid_owner, uuid_game, rarity, name, condition, image, amount) VALUES(?, ?, ?, ?, ?, ?, ?)", session['user_id'], game[0]['uuid_game'], achrarity, achname, achcondition, achimgr, achamount)
    else:
        db.execute("UPDATE games SET status = 'BEATEN' WHERE uuid_game = ?", game[0]['uuid_game'])
    return redirect(url_for('games'))

@app.route("/editgame", methods=["POST", "GET"])
@login_required
def editgame():
    if request.method == "POST":
        id = request.form.get("hiddenedit")

        dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
        username = dbusername[0]["username"]

        dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
        pfp = dbpfp[0]["pfp"]

        selectedgame = db.execute("SELECT * FROM games WHERE uuid_owner = ? AND uuid_game = ?", session['user_id'], id)
        selectedgameachievements = db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_game = ?", session['user_id'], id)
        if not selectedgameachievements:
            selectedgameachievements = ""
            achids = []
        else:
            achids = db.execute("SELECT uuid_achievement FROM achievements WHERE uuid_owner = ? AND uuid_game = ?", session['user_id'], id)
            for i in range(len(achids)):
                achids[i] = achids[i]['uuid_achievement']

        freeid = db.execute("SELECT MAX(uuid_achievement) FROM achievements ORDER BY uuid_achievement DESC")[0]['MAX(uuid_achievement)']
        if freeid == None:
            freeid = 1
        else:
            freeid += 1

        return render_template("dashboardeditgame.html", username = username, userpfp = pfp, gametoedit = selectedgame, achievementsofgame = selectedgameachievements, gameid = id, freeid = freeid, achids = achids)
    else:
        return redirect(url_for('games'))

@app.route("/saveeditedgame", methods=["POST"])
@login_required
def saveeditedgame():

    editedgame = json.loads(request.form['sgjogo'])
    gameid = json.loads(request.form['gameid'])
    selectedgame = db.execute("SELECT * FROM games WHERE uuid_owner = ? AND uuid_game = ?", session['user_id'], gameid)

    if 'icon' in request.files:
        gameimg = request.files['icon']
        filename = str(uuid.uuid4()) + '.png'
        gameimg.save(os.path.join('static', 'images', 'gameicons', filename))
        gameimgr = "/static/images/gameicons/" + filename
    else:
        gameimgr = selectedgame[0]['icon']

    gametitle = editedgame['title']
    if gametitle == '':
        gametitle = "Unnamed Game"

    gametitle = gametitle[:50]

    gamedescription = editedgame['description']
    if not gamedescription:
        gamedescription = "Game Without Description"

    db.execute("UPDATE games SET title = ?, description = ?, icon = ? WHERE uuid_game = ?", gametitle, gamedescription, gameimgr, gameid)

    achievementsuuid = db.execute("SELECT uuid_achievement FROM achievements WHERE uuid_game = ?", gameid)\

    achids = json.loads(request.form['achids'])['achids']

    existingids = []
    for i in range(len(achievementsuuid)):
        existingids.append(achievementsuuid[i]['uuid_achievement'])

    for i in range(len(achids)):
        achids[i] = int(achids[i])

    if len(existingids) != 0:
        for x in range(len(achievementsuuid)):
            if existingids[x] not in achids:
                db.execute("DELETE FROM achievements WHERE uuid_achievement = ?", achievementsuuid[x]['uuid_achievement'])
        for x in range(len(achids)):
            texto = "image" + str(x)
            if texto in request.files:
                achimg = request.files[texto]
                filename = str(uuid.uuid4()) + '.png'
                achimg.save(os.path.join('static', 'images', 'achievements', filename))
                achimgr = "/static/images/achievements/" + filename
            else:
                achimgr = request.form[texto]

            achname = editedgame['achievements'][x]['name']
            if achname == '':
                achname = "Unnamed Achievement"

            achname = achname[:50]

            achcondition = editedgame['achievements'][x]['condition']
            if not achcondition:
                achcondition = "Achievement Without Condition"

            achrarity = editedgame['achievements'][x]['rarity']
            if achrarity not in RARITIES:
                achrarity = "COMMON"

            achamount = int(editedgame['achievements'][x]['amount'])
            if achamount < 1:
                achamount = 1

            achid = int(editedgame['achievements'][x]['id'])

            if achid in existingids:
                db.execute("UPDATE achievements SET rarity = ?, name = ?, condition = ?, image = ?, amount = ?, progress = 0 WHERE uuid_achievement = ?", achrarity, achname, achcondition, achimgr, achamount, achid)
            else:
                db.execute("INSERT INTO achievements (uuid_owner, uuid_game, rarity, name, condition, image, amount, uuid_achievement) VALUES(?, ?, ?, ?, ?, ?, ?, ?)", session['user_id'], gameid, achrarity, achname, achcondition, achimgr, achamount, achid)
    else:
        for x in range(len(achids)):
            texto = "image" + str(x)
            if texto in request.files:
                achimg = request.files[texto]
                filename = str(uuid.uuid4()) + '.png'
                achimg.save(os.path.join('static', 'images', 'achievements', filename))
                achimgr = "/static/images/achievements/" + filename
            else:
                achimgr = "/static/images/default/default.png"

            achname = editedgame['achievements'][x]['name']
            if achname == '':
                achname = "Unnamed Achievement"

            achname = achname[:50]

            achcondition = editedgame['achievements'][x]['condition']
            if not achcondition:
                achcondition = "Achievement Without Condition"

            achrarity = editedgame['achievements'][x]['rarity']
            if achrarity not in RARITIES:
                achrarity = "COMMON"

            achamount = int(editedgame['achievements'][x]['amount'])
            if achamount < 1:
                achamount = 1

            achid = int(editedgame['achievements'][x]['id'])

            db.execute("INSERT INTO achievements (uuid_owner, uuid_game, rarity, name, condition, image, amount, uuid_achievement) VALUES(?, ?, ?, ?, ?, ?, ?, ?)", session['user_id'], gameid, achrarity, achname, achcondition, achimgr, achamount, achid)


    if achids == []:
        db.execute("DELETE FROM achievements WHERE uuid_game = ? AND uuid_owner = ?", gameid, session['user_id'])
        db.execute("UPDATE games SET status = ? WHERE uuid_game = ?", 'BEATEN', gameid)
    else:
        db.execute("UPDATE games SET status = ? WHERE uuid_game = ?", 'NOT BEATEN', gameid)

    """
    if achids != []:
        for x in range(len(achids)):
            texto = "image" + str(x)
            if texto in request.files:
                achimg = request.files[texto]
                filename = str(uuid.uuid4()) + '.png'
                achimg.save(os.path.join('static', 'images', 'achievements', filename))
                achimgr = "/static/images/achievements/" + filename
            else:
                achimgr = "/static/images/default/default.png"

            achname = editedgame['achievements'][x]['name']
            if achname == '':
                achname = "Unnamed Achievement"

            achname = achname[:50]

            achcondition = editedgame['achievements'][x]['condition']
            if not achcondition:
                achcondition = "Achievement Without Condition"

            achrarity = editedgame['achievements'][x]['rarity']
            if achrarity not in RARITIES:
                achrarity = "COMMON"

            achamount = int(editedgame['achievements'][x]['amount'])
            if achamount < 1:
                achamount = 1
    else:
        print("There is no Achievements!")
        db.execute("DELETE FROM achievements WHERE uuid_game = ? AND uuid_owner = ?", gameid, session['user_id'])
    """

    return redirect(url_for('games'))

@app.route("/gamescompleted", methods=["POST","GET"])
@login_required
def gamescompleted():
    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    completedgames = []

    allgames = db.execute("SELECT * FROM games WHERE uuid_owner = ?", session['user_id'])
    for game in allgames:

        gameprogress = 0

        allachievements = db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_game = ?", session['user_id'], game['uuid_game'])
        for achievement in allachievements:
            if achievement['progress'] != achievement['amount']:
                gameprogress -= 1

        if gameprogress == 0:
            completedgames.append(game)
    completedgames.sort(key=watchForName)

    return render_template("dashboardgamescompleted.html", username = username, userpfp = pfp, completedgames = completedgames)

def watchForName(e):
  return e['title']

@app.route("/closegames", methods=["POST","GET"])
@login_required
def closegames():
    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    closegames = []
    achievementspercent = []

    allgames = db.execute("SELECT * FROM games WHERE uuid_owner = ?", session['user_id'])
    for game in allgames:
        percentsum = 0

        allachievements = db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_game = ?", session['user_id'], game['uuid_game'])
        achievementsqtd = len(allachievements)
        percentperachievement = 100/achievementsqtd

        for achievement in allachievements:
            achievementprogress = achievement['progress']
            achievementamount = achievement['amount']
            percentsum += int(((achievementprogress/achievementamount)*percentperachievement))

        if achievementsqtd % 3 == 0:
            percentsum += 1

        if percentsum < 100 and percentsum >= 90:
            closegames.append(game)
            achievementspercent.append(percentsum)
    return render_template("dashboardgamesclose.html", username = username, userpfp = pfp, closegames = closegames, progress = achievementspercent)



@app.route("/dashboard", methods=["GET", "POST"])
@login_required
def dashboard():
    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    lastupdate = db.execute("SELECT day_updated FROM homequests WHERE uuid_owner = ?", session['user_id'])
    dayepoch = int(round((int(time.time())/86400), 0))

    if lastupdate:
        lastupdate = lastupdate[0]['day_updated']

    if lastupdate != dayepoch:
        achievementQuests()
    scanForErrors()

    daily = []
    daily.append(db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement IN (SELECT daily1_uuid_achievement FROM homequests WHERE uuid_owner = ?)", session['user_id'], session['user_id']))
    daily.append(db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement IN (SELECT daily2_uuid_achievement FROM homequests WHERE uuid_owner = ?)", session['user_id'], session['user_id']))
    daily.append(db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement IN (SELECT daily3_uuid_achievement FROM homequests WHERE uuid_owner = ?)", session['user_id'], session['user_id']))

    for i in range(len(daily)):
        if daily[i] == []:
            daily[i] = 0
        else:
            daily[i] = daily[i][0]

    weekly = db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement IN (SELECT weekly_uuid_achievement FROM homequests WHERE uuid_owner = ?)", session['user_id'], session['user_id'])
    if weekly == []:
        weekly = 0
    else:
        weekly = weekly[0]

    monthly = db.execute("SELECT * FROM games WHERE uuid_owner = ? AND uuid_game IN (SELECT monthly_uuid_game FROM homequests WHERE uuid_owner = ?)", session['user_id'], session['user_id'])
    if monthly == []:
        monthly = 0
    else:
        monthly = monthly[0]

    return render_template("dashboardhome.html", username = username, userpfp = pfp, daily=daily, weekly=weekly, monthly=monthly)

def achievementQuests():
    # Day number
    dayepoch = int(round((int(time.time())/86400), 0))
    week = datetime.utcfromtimestamp(dayepoch*86400).isocalendar().week
    month = datetime.utcfromtimestamp(dayepoch*86400).month

    # Detect if it is up-to-date
    lastupdate = db.execute("SELECT day_updated FROM homequests WHERE uuid_owner = ?", session['user_id'])

    if lastupdate != []:
        lastupdate = lastupdate[0]['day_updated']
    else:
        db.execute("INSERT INTO homequests (uuid_owner, day_updated) VALUES(?, ?)", session['user_id'], dayepoch)
        lastupdate = 0

    random.seed(dayepoch)
    dailyach = db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND NOT rarity = 'ULTRARARE' AND progress <> amount", session['user_id'])
    if dailyach == []:
        for i in range(3):
            db.execute("UPDATE homequests SET daily" + str(i + 1) + "_uuid_achievement = ? WHERE uuid_owner = ?", 0, session['user_id'])
    else:
        if len(dailyach) >= 3:
            dailysize = 3
        else:
            dailysize = len(dailyach)
        dailyselected = random.sample(range(len(dailyach)), dailysize)
        for i in range(dailysize):
            db.execute("UPDATE homequests SET daily" + str(i + 1) + "_uuid_achievement = ? WHERE uuid_owner = ?", dailyach[dailyselected[i]]['uuid_achievement'], session['user_id'])
        zeroer = 3
        while(zeroer > dailysize):
            db.execute("UPDATE homequests SET daily" + str(zeroer) + "_uuid_achievement = ? WHERE uuid_owner = ?", 0, session['user_id'])
            zeroer -= 1

    if week != datetime.utcfromtimestamp(lastupdate*86400).isocalendar().week:
        random.seed(week * dayepoch)
        weeklyach = db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND rarity = 'ULTRARARE' AND progress <> amount", session['user_id'])
        if weeklyach == []:
            db.execute("UPDATE homequests SET weekly_uuid_achievement = ? WHERE uuid_owner = ?", 0, session['user_id'])
        else:
            weeklyselected = random.randint(0, len(weeklyach) - 1)
            db.execute("UPDATE homequests SET weekly_uuid_achievement = ? WHERE uuid_owner = ?", weeklyach[weeklyselected]['uuid_achievement'], session['user_id'])

    if month != datetime.utcfromtimestamp(lastupdate*86400).month:
        random.seed(month * dayepoch)
        monthlygame = db.execute("SELECT * FROM games WHERE uuid_owner = ? AND status = ?", session['user_id'], "NOT BEATEN")
        if monthlygame == []:
            db.execute("UPDATE homequests SET monthly_uuid_game = ? WHERE uuid_owner = ?", 0, session['user_id'])
        else:
            monthlyselected = random.randint(0, len(monthlygame) - 1)
            db.execute("UPDATE homequests SET monthly_uuid_game = ? WHERE uuid_owner = ?", monthlygame[monthlyselected]['uuid_game'], session['user_id'])

    db.execute("UPDATE homequests SET day_updated = ? WHERE uuid_owner = ?", dayepoch, session['user_id'])

# TODO AGAIN
def scanForErrors():
    # LOAD ALL SELECTED IDS
    selected = []
    selected.append(db.execute("SELECT daily1_uuid_achievement FROM homequests WHERE uuid_owner = ?", session['user_id']))
    selected.append(db.execute("SELECT daily2_uuid_achievement FROM homequests WHERE uuid_owner = ?", session['user_id']))
    selected.append(db.execute("SELECT daily3_uuid_achievement FROM homequests WHERE uuid_owner = ?", session['user_id']))
    selected.append(db.execute("SELECT weekly_uuid_achievement FROM homequests WHERE uuid_owner = ?", session['user_id']))
    selected.append(db.execute("SELECT monthly_uuid_game FROM homequests WHERE uuid_owner = ?", session['user_id']))

    # LOAD EVERYTHING FROM THE IDS
    exist = []
    exist.append(db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement = ?", session['user_id'], selected[0][0]['daily1_uuid_achievement']))
    exist.append(db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement = ?", session['user_id'], selected[1][0]['daily2_uuid_achievement']))
    exist.append(db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement = ?", session['user_id'], selected[2][0]['daily3_uuid_achievement']))
    exist.append(db.execute("SELECT * FROM achievements WHERE uuid_owner = ? AND uuid_achievement = ? AND rarity = ?", session['user_id'], selected[3][0]['weekly_uuid_achievement'], 'ULTRARARE'))
    exist.append(db.execute("SELECT * FROM games WHERE uuid_owner = ? AND uuid_game = ?", session['user_id'], selected[4][0]['monthly_uuid_game']))

    for i in range(len(exist)):
        if exist[i] == []:
            if i + 1 in [1, 2, 3]:
                db.execute("UPDATE homequests SET daily" + str(i + 1) + "_uuid_achievement = ? WHERE uuid_owner = ?", 0, session['user_id'])
            elif i + 1 == 4:
                db.execute("UPDATE homequests SET weekly_uuid_achievement = ? WHERE uuid_owner = ?", 0, session['user_id'])
            else:
                db.execute("UPDATE homequests SET monthly_uuid_game = ? WHERE uuid_owner = ?", 0, session['user_id'])

@app.route("/user", methods=["GET", "POST"])
@login_required
def user():
    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    return render_template("dashboarduser.html", username = username, userpfp = pfp)

@app.route("/savenewpfp", methods=["GET", "POST"])
@login_required
def savenewpfp():
    if 'image' in request.files:
        gameimg = request.files['image']
        filename = str(uuid.uuid4()) + '.png'
        gameimg.save(os.path.join('static', 'images', 'pfp', filename))
        gameimgr = "/static/images/pfp/" + filename
    else:
        gameimgr = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])[0]["pfp"]

    db.execute("UPDATE users SET pfp = ? WHERE uuid = ?", gameimgr, session['user_id'])
    return redirect(url_for('user'))

@app.route("/savenewusername", methods=["POST"])
@login_required
def savenewusername():
    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    if not request.form.get("username"):
        return apology2("must provide username", pfp, username, 400)
    else:
        newusername = request.form.get("username")

    if len(newusername) < 8:
        return apology2("username must be at least 8 characters", pfp, username, 400)

    oldusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])[0]["username"]
    allusernames = db.execute("SELECT * FROM users WHERE username = ?", newusername)

    if newusername == oldusername:
        return apology2("username must be different than the old one", pfp, username, 400)

    if len(allusernames) != 0:
        return apology2("there is already another user with this username", pfp, username, 400)

    db.execute("UPDATE users SET username = ? WHERE uuid = ?", newusername, session['user_id'])
    return redirect(url_for('user'))

@app.route("/savenewpassword", methods=["POST"])
@login_required
def savenewpassword():
    dbusername = db.execute("SELECT username FROM users WHERE uuid = ?", session["user_id"])
    username = dbusername[0]["username"]

    dbpfp = db.execute("SELECT pfp FROM users WHERE uuid = ?", session["user_id"])
    pfp = dbpfp[0]["pfp"]

    if not request.form.get("oldpassword"):
        return apology2("must provide your old password", pfp, username, 400)
    else:
        oldpassword = request.form.get("oldpassword")

    if len(oldpassword) < 8:
        return apology2("your old password must be at least 8 characters", pfp, username, 400)

    pwrd = db.execute("SELECT password FROM users WHERE uuid = ?", session["user_id"])[0]["password"]

    if not check_password_hash(pwrd, request.form.get("oldpassword")):
        return apology2("wrong old password", pfp, username, 400)

    if not request.form.get("newpassword"):
        return apology2("must provide your new password", pfp, username, 400)
    else:
        newpassword = request.form.get("newpassword")
    if len(newpassword) < 8:
        return apology2("your new password must be at least 8 characters", pfp, username, 400)

    if newpassword == oldpassword:
        return apology2("your old and new passwords should not be equal", pfp, username, 400)

    if newpassword != request.form.get("repeatpassword"):
        return apology2("the passwords do not match", pfp, username, 400)

    hash = generate_password_hash(newpassword, method='pbkdf2:sha256', salt_length=8)

    db.execute("UPDATE users SET password = ? WHERE uuid = ?", hash, session['user_id'])
    return redirect(url_for('user'))

@app.route("/deletegame", methods=["POST"])
@login_required
def deletegame():
    gameid = json.loads(request.form['gameid'])
    db.execute("DELETE FROM achievements WHERE uuid_game = ? AND uuid_owner = ?", gameid, session['user_id'])
    db.execute("DELETE FROM games WHERE uuid_game = ? AND uuid_owner = ?", gameid, session['user_id'])
    return redirect(url_for('games'))