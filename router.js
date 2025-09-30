const express = require("express");
const path = require("path");
const fs = require("fs");
const CHARACTERS_JSON = path.join(__dirname, "data/characters.json");

router = express.Router();

router.get("/api/characters", function(req, res) {
  fs.readFile(CHARACTERS_JSON, function(err, data) {
    if (err) process.exit(1);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.json(JSON.parse(data));
  });
});

router.get("/api/characters/students", function(req, res) {
  fs.readFile(CHARACTERS_JSON, function(err, data) {
    if (err) process.exit(1);
    json = JSON.parse(data);
    students_array = [];
    for (character of json) {
      if (character.hogwartsStudent == true) {
        students_array.push(character);
      }
    }
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.json(students_array);
  });
});

router.get("/api/characters/staff", function(req, res) {
  fs.readFile(CHARACTERS_JSON, function(err, data) {
    if (err) process.exit(1);
    json = JSON.parse(data);
    staff_array = [];
    for (character of json) {
      if (character.hogwartsStaff == true) {
        staff_array.push(character);
      }
    }
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.json(staff_array);
  });
});

router.get("/api/characters/house/:house", function(req, res) {
  fs.readFile(CHARACTERS_JSON, function(err, data) {
    if (err) process.exit(1);
    json = JSON.parse(data);
    house_array = [];
    for (character of json) {
      if (character.house.toLowerCase() == req.params.house.toLowerCase()) {
        house_array.push(character);
      }
    }
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.json(house_array);
  });
});
