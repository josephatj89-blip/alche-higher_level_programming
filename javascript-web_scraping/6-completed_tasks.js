#!/usr/bin/node
const request = require('request');

request.get(process.argv[2], function (error, response, body) {
  if (error) {
    console.log(error);
  } else {
    const todos = JSON.parse(body);
    const completed = {};

    for (let i = 0; i < todos.length; i++) {
      if (todos[i].completed) {
        const id = todos[i].userId;
        if (completed[id] === undefined) {
          completed[id] = 1;
        } else {
          completed[id]++;
        }
      }
    }

    console.log(completed);
  }
});
