# CUSTOM ACHIEVEMENTS
#### Video Demo:  <https://youtu.be/3FGa1KHJ26o>
## Description
This is my CS50x final project. It's purpose is make achievement making and tracking in games that does not have them easier, because there's a lot of games that have bad or lack achievements.
## Features:
* Account creation and management
* Daily, weekly and monthly achievements to encourage their completion
* Add any game or achievement
* Edit or remove any game or achievement
* 4 different rarities for each achievement
* Achievement progression management
## Pages breakdown:
* ### `Homepage`
This is the first page the user will encounter when entering the website.

The first thing they will see is a banner with a background and logo referencing a popular video game, such as Overcooked!, Minecraft, Valorant and so on.

Scrolling down, they can read a brief description of the website's capabilities.

On this page, they may also click on a button to redirect them to the login page or, if they are already logged in, to their dashboard.

* ### `Login`

Upon reaching `/login`, the user may insert their Username and Password to log in and gain permission to access their information.

Otherwise, they might click on a link to redirect themselves to the registration page.

* ### `Register`

Here, the user is requested to insert their desired Username, E-mail and Password.

If inserted correctly, the user is redirected to login themselves.

* ### `Dashboard / Home`

The user now sees their dashboard. It contains a brief welcome message to the user and their daily, weekly and monthly challenges.

The server recognizes if the user has completed one of the challenges and, if so, it changes their display.

If the user removes one of the achievements or game displayed, the server will remove it from the challenge list.

* ### `Games`

On this page, the user may see all their games, achievements and their progress in completing it.

They might also click a button to edit it.

* ### `Edit`

Here it is possible to edit everything from the game and it's achievements. The user might want to delete or add achievements, change their requirements and images, change the game's description or delete the game!

> Upon editing the game, every achievement's progress will be lost!

* ### `Add game`

This is the place where the user will go to add a new game to their dashboard. Similar to the Edit page, the user can edit everything from the game and it's achievements.

* ### `Games Completed`

This page will show a list of every game the user has completed.

* ### `Games Close to 100%`

This page will show a list of every game that the user's progress is higher than 90% but lower than 100%.

* ### `User Page`

Here, the user can change their profile picture, username (if the new one hasn't been used yet) or password.

## Code Description:

> Every user, game, achievement are stored in the server's database. The images used are saved in the server's files and then their directory is saved where it needs to be saved.
>
> Every page in this website is mobile-friendly, thanks to some CSS and JavaScript codes.

* ### Homepage:
The most important part of the homepage is the banner. The server randomizes and chooses one of the banner combinations stored in it, then, it sends to the user what has been chosen.

* ### Login/Register:
The server either compare if the username inserted has been used or compares if the username/password combination inserted matches a user in the database.

* ### Dashboard:
The dashboard contains a code to randomize some of the objectives daily, weekly or monthly.
First, it gets the current day based on days after the UNIX epoch.
Then, it compares the day with the user's last day update on the database.
If these numbers are different, it will update everything that needs to be updated.

> The only achievements and games that may appear are the ones that hasn't been completed at the time the update is called.

To scan if the achievement has been completed, it simply compares if their progress matches their amount required.

* ### Games:
Here, 90% of the page's code is written in JavaScript.
Every update to the achievement's progress are sent to the server to update it accordingly.

The progress is calculated by getting the percentage for each unique achievement and it's progress/requirement percentage.

> If the achievement has only one requirement, instead of a progress bar it is shown to the user a checkbox.

If the game's achievements are completed, the server changes the game's status to "BEATEN" and then shows a little star on the bar above the game. If the game has no achievements, it's status is automatically changed to "BEATEN".

* ### Add / Edit Game:
The majority of the code written here is also JS.

To add new games/achievements to the db, the server only does a INSERT INTO call.

When editing, if the achievement is deleted, the server deletes it from the DB aswell and, if a new achievement is created, a new uuid is assigned to it.

* ### Games Completed/Close to 100%:
In the server-side code, a list is created with the games that follows the criteria of the page. Then, it is shown to the user with jinja/html code.

* ### User page:
The code used in this page is similar to the one used in the login/register.

The server tests every information given and then updates it in the db.

## Things to (maybe) add/change in the future and considerations:

* ### Import/Export games:
It may be possible to include every achievement and their game into a file and send/import it to your dashboard, so it could be a good adition to the future.

* ### Code organization:
When creating this website, I've had many problems when doing frontend and backend at the same time. For the future, I may want to do everything backend related before messing with frontend, as it would make me less confused when adding new things.

* ### Brainstorming:
When I was thinking of the features the website could have, I added every good idea into the project, only to remove them later on. On the future, I should filter my ideas and relfect if they are duable or not.

* ### Apology pages:
There was some features I was insecure adding onto the project or I didn't know for sure how to implement them but, for style, I've mantained the links and codes. Some of these features include:
1. Password resetting
1. Error messages while registering/loging in
1. Error messages when changing user details such as username, password and profile picture

## Extra:
This was a thing I always wanted to have on my PC, so I could track my progress in every video game I had (especially from my Nintendo consoles). For this reason, I had an extra motivation to do it and imagine all the features I always wanted in a page like this.