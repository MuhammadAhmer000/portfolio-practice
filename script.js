const input = document.getElementById('cmd');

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

        
        `;

     }, 
    projects: function(){ },
    contact: function(){ },
    clear: function(){ }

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

input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        print(commands[input.value]());
        input.value = "";
    }
});