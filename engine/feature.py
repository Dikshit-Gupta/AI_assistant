import playsound as ps
from hugchat import hugchat
import speech_recognition as sr
import pyttsx3 
import requests

# def speak(text):
#     engine = pyttsx3.init('sapi5')
#     voice = engine.getProperty('voices')
#     engine.setProperty('voice',voice[1].id)
#     engine.setProperty('rate',150)
#     engine.say(text)
#     engine.runAndWait()


def playassistsound():
    music_dir = 'body//assets/audio/omnitrix.mp3'
    ps.playsound(music_dir)

    # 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



def get_response(prompt):
    # by using ollama model llama3 
    url = "http://localhost:11434/api/generate"
    data = {
        "model":"llama3",
        "prompt":prompt,
        "stream":False
        }
    responce = requests.post(url , json = data)
    if(responce.status_code == 200):
        return responce.json()['response'].strip()
    else:
        return f"Error: {responce.status_code}"





