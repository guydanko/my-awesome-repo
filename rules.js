// Vulnerable code that matches the rule

// Importing path-parse package
const pathParse = require('path-parse');

// Using vulnerable methods from path-parse package
let posixPath = pathParse.pathParse.posix('/home/user/dir/file.txt');
let win32Path = pathParse.pathParse.win32('C:\\path\\dir\\file.txt');
let splitPath = pathParse.splitPathRe('/home/user/dir/file.txt');
let splitTail = pathParse.splitTailRe('/home/user/dir/file.txt');
let posixSplit = pathParse.posixSplitPath('/home/user/dir/file.txt');
