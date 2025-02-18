# A Simple Hello World Node Demo 
Example used to demonstrate ```docker init``` CLI for a simple Hello World Node Program

## Run the application
You can simply use `node server.js` command.

This script creates a simple HTTP server that listens on port 3000 and returns a response with the message "Hello from Docker!" when accessed. You can save this script as app.js in your project directory and then run it using the command node app.js from the terminal.

Those commands will start a http server listening on port `3000` 
and if your request `http://localhost:3000` you'll see the following output: 


### Node.js Application with Error Handling
# Instructions Breakdown:

# 1. Build & Run the App:
Install dependencies:
npm install

Run the app:
npm start

# 2. Docker Build & Run:

Build the Docker image:
docker build -t <image-name> .

Run the container:
docker run -p 3000:3000 <image-name>

# 3. Error Endpoints:
The app provides the following error endpoints, each responding with a corresponding HTTP status code:

Endpoint	                                Status_Code
http://localhost:3000/health_check 	    	200
http://localhost:3000/bad-request 	   	  400
http://localhost:3000/unauthorized  	 	  401
http://localhost:3000/forbidden	      	  403
http://localhost:3000/not-found	      	  404
http://localhost:3000/timeout	     	      408
http://localhost:3000/internal-error 	  	500
http://localhost:3000/not-implemented	 	  501
http://localhost:3000/service-overloaded	502
http://localhost:3000/service-unavailable	503
http://localhost:3000/connection-refused	521
http://localhost:3000/file-empty	 	   	  204
http://localhost:3000/helper-not-found 	  500
http://localhost:3000/tcp-error	 	   	   	504
http://localhost:3000/dns-failed	 	   	  502

# 4. Testing with Postman:
Open Postman.
Send GET requests to the URLs listed above.
Verify that each endpoint returns the corresponding status code.

# 5. Health Check:
You can use the /health-check endpoint to check if the application is running properly.
Example: http://localhost:3000/health-check
This should return a 200 OK status.

# 6. Troubleshooting:
If the app isn't running correctly, check if the required dependencies are installed.
Make sure the container is running on the correct port (3000).
Review error logs for more information if endpoints aren't working as expected.
