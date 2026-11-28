const login = require("facebook-chat-api");
const fs = require("fs");

login({appState: JSON.parse(fs.readFileSync("appstate.json", "utf8"))}, (err, api) => {
  if(err) return console.error(err);
  api.listenMqtt((err, event) => {
    if(err) return console.error(err);
    if(event.type === "message" && event.body){
      if(event.body === "!bonjour"){
        api.sendMessage("Salut ! Je suis ton bot 🤖", event.threadID);
      }
    }
  });
});
