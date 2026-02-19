import { configDotenv } from "dotenv";
configDotenv()

import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import readline from "readline/promises"

if(!process.env.GEMINI_API_KEY){
    console.log("Api key is not loaded")
    process.exit(1)
}

const api = new GoogleGenAI({})


const read = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let history=[]

if(fs.existsSync("files.json")){
    try {
        history=JSON.parse(fs.readFileSync("files.json"))
    } catch (error) {
        console.log("failed to read data ",error.message)
        throw error
    }
    
}

async function readInput() {

    let chat = null;
    chat = await api.chats.create({
    model:'gemini-3-flash-preview',
    history:history
    })

    while(true){
        try {
            const ans = await read.question("you: ")
            if(ans.toLowerCase()=="exit"){
                break;
            }

            if(ans.toLowerCase()=="clear"){
                history=[]
                chat = await api.chats.create({
                model:'gemini-3-flash-preview',
                history:history
                })
                continue;
            }

            if(ans.toLowerCase()=="history"){
            const data = history
            if(data.length>20){
                const newArr=data.slice(-20)
            for(let test of newArr) {
                process.stdout.write(`${test.role}\n`)
                process.stdout.write(`${test.parts[0].text}\n`)
            };
            continue;
            } else {
                for(let test of data){
                    process.stdout.write(`${test.role}\n`)
                    process.stdout.write(`${test.parts[0].text}\n`)
                };
                continue
            }
            }

            if(ans.toLowerCase()=='help'){
                process.stdout.write('1) exit : you can just type exit to exit out of chat\n')
                process.stdout.write('2) history : you can get all the chats by typing history in chat \n')
                process.stdout.write('3) clear : you can clear all the chat history by typing clear in chat \n')
                process.stdout.write('4) help : you can get all the available commands by typing help in chat \n')
                continue;
            }
            let a=null;
            history.push({role:'user',parts:[{text:ans}]})
            a = await chat.sendMessageStream({
                message:`${ans}`
            })
            const  tokens = a.usageMetadata?.totalTokenCount ?? 0
            console.log("Tokens used : ",tokens )
            let fullResponse=''
            process.stdout.write("model: ")
            for await(let i of a){
                process.stdout.write(i.text)
                fullResponse+=i.text
            }
            history.push({role:'model',parts:[{text:fullResponse}]})
            await fs.promises.writeFile("files.tmp",JSON.stringify(history))
            await fs.promises.rename('files.tmp',"files.json")
        } catch (error) {
            console.log("error message : ", error)
        }
    }
    read.close()
}
readInput()
