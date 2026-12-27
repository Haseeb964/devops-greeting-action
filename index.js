const core = require('@actions/core');
const greeting = 'Hello, ' + core.getInput('name') + '!';
console.log(greeting);
core.setOutput('greeting', greeting);
