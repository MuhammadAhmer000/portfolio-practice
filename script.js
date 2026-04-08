const input = document.getElementById('cmd');

const commands = {
    help: function(){
        let div = document.createElement('div');
        div.className = "reg-text";
        div.innerHTML = `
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

        document.getElementById('content').appendChild(div);
        
         },
    about: function(){

        let div = document.createElement('div');
        div.className = 'reg-text';
        div.innerHTML = `
        
            <span class="green-text">guest@portfolio</span><span class="reg-text">:</span><span class="green-text">~</span><span class="reg-text">$</span>
            <span class="white-text">${input.value}</span>


            <div id="about">
                <strong><span class="blue-text">ABOUT</span></strong><br>
                <span class="white-text"><p>I build fast, thoughtful software — from pixel-perfect<br>UIs to robust backend systems.</p></span>
            </div>

            <span class="reg-text">Run <strong><span class="green-text">skills</span></strong> to see what I work with.</span>
            <pre> </pre>

        `
        document.getElementById('content').appendChild(div);

     },
    skills: function(){return "returns my current skillset with its respective strength." }, 
    projects: function(){return "returns a list of my projects, its status, and its descriptions" },
    contact: function(){return "returns a list of verified contacts" },
    clear: function(){ return "clears the page of all content." }

}

input.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        commands[input.value]();
        input.value = "";
    }
});