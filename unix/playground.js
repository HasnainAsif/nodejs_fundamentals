const { spawn, exec } = require('node:child_process');

// echo 'some string' | tr ' ' '\n'

////////////////////////////////////////////////////////////////////////
// spawn is used to start new processes/applications. ls, cat, echo -- these are applications installed in our linux machine.
// one spawn method can run only one process at a time. For running another process, use another spawn method.

// Bash execution order is --> alias, functions, builtin functions, path

// From shell same result can be achieved by --> echo $PATH
// console.log(process.env.PATH); // paths; where linux executable files exist like ls, cat etc
// In paths, there is a bin folder also; which contains executable files like ls, cat, echo etc. That's why we are able to run these in spawn
// we cannot run "ll" command in spawn because "ll" is an alias for "ls -l -a" and spawn cannot execute aliases
// NOTE: spawn can run any file which exists in any of the the paths
// Spawn can run any file in our OS. If it exists in any of our path folders, we can only specify file name but if its not in path folders, then we need to add full-path(relative path) of file

// spawn only runs paths and not alias, functions or builtin ---- Explained in lecture 124 (Demystifying Bash Execution Order: Aliases, Functions, Built-ins, and Path)
// const subProcess = spawn('ls'); // spawn accepts all executable(bianry) files
// const subProcess = spawn('ls', ['-l']); // second argument i.e; ['-l'], is arguments to our new process/application. In our case, we are running a new process ls
const subProcess = spawn(
  'bash',
  {
    cwd: process.cwd(), // optional and default value. cwd of our nodejs application will be passed to bash child process.
    env: process.env, // optional and default value. This env will be passed to bash child process. -- process.env returns all the ENVs of current nodejs application and its parent process(who shared their envs with child processes while spawing)
  },
  ['./scripts.sh']
); // spawn starts a non-login and non-interative shell and executing scripts.sh file

//// spawn returns response in stream
subProcess.stdout.on('data', (data) => {
  console.log(data.toString());
});

////////////////////////////////////////////////////////////////////////
// // exec is build on top of spawn. Whenwever we call exec method, it spawns a shell.
// // exec is used to run commands in existing shell and cannot not start a new process
// // In other words, exec runs shell scripts.

// /**
//  * // // Explained in lecture 127 (Understanding shell config file) - Understanding Node.js: Core Concepts
//  * exec runs on non-login and non-interative shell. A non-interactive shell do not start ~/.bashrc file (if we are using bash terminal)
//  * Our bash terminal runs on a non-login and interactive shell. An interactive shell executes ~/.bashrc file before allowing us to write any commands
//  * ll command is an alias defined in ~/.bashrc. Thats why we do not have access of ll command in exec and spawn but could access it in our teminal
//  * To run ~/.bashrc file here, we could write commands as follows: source ~/.bashrc && ls -l. Now, .bashrc file will load whenever user will call exec function. That could be over burden also. Instead, we could write our own sh file in current working directory and source it.
//  */

/////////////////////// --> Example
// // ls -l will work as a single command in exec but not in spawn. In Spawn, -l will be passed to 2nd argument
// exec(
//   'ls -l',
//   { shell: '/bin/bash' }, // optional
//   (error, stdout, stderr) => {
//     if (error) {
//       console.error(error);
//       return;
//     }
//     console.log(stdout);
//     console.log(`stderr: ${stderr}`);
//   }
// );

/////////////////////// --> Example
// // below command will not work in spawn because there are two applications in one command; one is echo and 2nd is tr(translate) (NOTE: use of 'tr' below is to replace empty string with new line)
// exec("echo 'some string' | tr ' ' '\n'", (error, stdout, stderr) => {
//   if (error) {
//     console.error(error);
//     return;
//   }
//   console.log(stdout);
//   console.log(`stderr: ${stderr}`);
// });
