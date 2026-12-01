# Assignment 10 - run each question in its own terminal
npm install -g json-server@0.17.4

cd q1 && json-server --watch db.json --port 3001
cd q2 && json-server --watch db.json --port 3002
cd q3 && json-server --watch db.json --port 3003
cd q4 && json-server --watch db.json --port 3004
cd q5 && json-server --watch db.json --port 3005
cd q6 && json-server --watch db.json --port 3006

Then open each folder's index.html in the browser.
