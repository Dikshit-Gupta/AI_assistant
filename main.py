# here we connect our frontend with main.py
# here we first set the venv and install the packages in it  
# here we set our virtual environment and install the packages in it
import os 
import eel

# here we set the port and start the eel server 
from engine.feature import playassistsound
from engine.feature import get_response
eel.init('body')


@eel.expose
def get_ai_response(prompt):
    # response = get_response(prompt)
    # return response
    response = get_response(prompt)
    return response  # Not ""
     

 
playassistsound()
os.system('start msedge.exe --app= "http://localhost:8000/index.html"')
eel.start('index.html',mode = None , host = 'localhost', block = True)


