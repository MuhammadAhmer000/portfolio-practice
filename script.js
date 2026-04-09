const input = document.getElementById('cmd');
const history_queue = [];
let key_index = -1; // or use null

const commands = {
    help: function(){
        return `
            <span class="green-text">guest@portfolio</span><span class="reg-text">:</span><span class="green-text">~</span><span class="reg-text">$</span>
            <span class="white-text">${input.value}</span>
            <br>

            <strong><span class="blue-text">AVAILABLE COMMANDS</span></strong><br>

            <strong><span class="green-text">about</span></strong>
            <span class="reg-text">Who I am and what I do</span><br>

            <strong><span class="green-text">skills</span></strong>
            <span class="reg-text">Languages, frameworks & tools</span><br>

            <strong><span class="green-text">projects</span></strong>
            <span class="reg-text">Things I've built</span><br>

            <strong><span class="green-text">contact</span></strong>
            <span class="reg-text">How to reach me</span><br>

            <strong><span class="green-text">clear</span></strong>
            <span class="reg-text">Clear the screen</span><br>

            <br>
        `;
        
         },
    about: function(){

        return `
        
            <span class="green-text">guest@portfolio</span><span class="reg-text">:</span><span class="green-text">~</span><span class="reg-text">$</span>
            <span class="white-text">${input.value}</span>


            <div id="about">
                <strong><span class="blue-text">ABOUT</span></strong><br>
                <span class="white-text"><p>I build fast, thoughtful software — from pixel-perfect<br>UIs to robust backend systems.</p></span>
            </div>

            <span class="reg-text">Run <strong><span class="green-text">skills</span></strong> to see what I work with.</span>
            <pre> </pre>

        `;

     },
    skills: function(){

        return `

         <span class="green-text">guest@portfolio</span><span class="reg-text">:</span><span class="green-text">~</span><span class="reg-text">$</span>
            <span class="white-text">${input.value}</span>
            <br>

            <strong><span class="blue-text">Table: Summary</span></strong><br>

            <table>
            <tr>
                <th>Skill</th>
                <th>Status</th>
                <th>Proficiency</th>
            </tr>
            <tr>
                <th>HTML</th>
                <th>On-going</th>
                <th>Intermediate</th>
            </tr>
            <tr>
                <th>CSS</th>
                <th>On-going</th>
                <th>Intermediate</th>
            </tr>
            <tr>
                <th>JavaScript</th>
                <th>On-going</th>
                <th>Beginner</th>
            </tr>

            <br>
        `;

     }, 
    projects: function(){

        return `
            <span class="green-text">guest@portfolio</span><span class="reg-text">:</span><span class="green-text">~</span><span class="reg-text">$</span>
            <span class="white-text">${input.value}</span>
            
            <ol>
                <li><span class="white-text">Command Line Portfolio (Terminal UI):</span> A browser-based terminal that mimics a Linux shell where users can type commands like help, projects, and contact to navigate your portfolio.</li>
                <li><span class="white-text">Real-Time Weather Dashboard:</span> Uses the OpenWeather API to display current weather, forecasts, and dynamic UI changes based on conditions.</li>
                <li><span class="white-text">GitHub Profile Analyzer:</span> Fetches data from the GitHub API to visualize repositories, languages used, and contribution stats.</li>
                <li><span class="white-text">Movie Search Web App:</span> Search and display movies using the The Movie Database API with filters, ratings, and responsive UI.</li>
                <li><span class="white-text">Interactive To-Do App (Advanced):</span> A productivity app with drag-and-drop tasks, deadlines, categories, and local storage persistence.</li>
            </ol>
            <br>
        
        `

     },
    contact: function(){

        return `
            <span class="green-text">guest@portfolio</span><span class="reg-text">:</span><span class="green-text">~</span><span class="reg-text">$</span>
            <span class="white-text">${input.value}</span>
            
            <ul>
                <li><span class="white-text"><a href="https://www.google.com/">Sarah Khan — Frontend Engineer:</a></span> Worked on UI optimization and responsive design improvements for web applications.</li>
                <li><span class="white-text"><a href="https://www.google.com/">Ahmed Al-Mansoori — Software Engineer:</a></span> Collaborated on backend integration and API handling for full-stack applications.</li>
                <li><span class="white-text"><a href="https://www.google.com/">Daniel Park — Product Manager:</a></span> Provided product direction, feature prioritization, and user experience insights.</li>
            </ul>
            <br>
        
        `

     },
    clear: function(){ } // don't need this I think

}

function print(htmlString){
    if (input.value !== 'clear'){
        let div = document.createElement('div');
        div.className = "reg-text";
        div.innerHTML = htmlString;
        document.getElementById('content').appendChild(div);

    } else{
        document.getElementById('content').innerHTML = "";
    }


}

function command_not_found(){

    let div = document.createElement('div');
    div.className = "reg-text";
    div.innerHTML = `

        <span class="green-text">guest@portfolio</span><span class="reg-text">:</span><span class="green-text">~</span><span class="reg-text">$</span>
            <span class="white-text">command '${input.value}' not found. please check 'help'</span>
            <br><br>
    
    `;
    document.getElementById('content').appendChild(div);
}

input.addEventListener('keydown', function(e) {

    if (e.key === 'Enter') {
        if (!(input.value in commands)){
            command_not_found();

        } else {
            print(commands[input.value]());
            key_index++;
            history_queue.push(input.value);
            console.log(history_queue); // remove later
            console.log(key_index);
            
            
        }

        input.value = "";
        document.getElementById( 'content' ).scrollIntoView();
    } else if (e.key === 'ArrowDown'){

        if (history_queue.length !== 0){

            if (key_index >= history_queue.length - 1){

            }
            else {
                key_index++;
                input.value = history_queue[key_index];
                
            }
                
            console.log(key_index);
            
        }
    
    } else if (e.key === 'ArrowUp'){

        if (history_queue.length !== 0){

            
            if (key_index <= 0) {}
            else {
                key_index--;
                input.value = history_queue[key_index];
            }
                
            console.log(key_index);
        }


    }

});

