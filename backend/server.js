const express = require("express");
const app = express();

const mongoose = require("mongoose");
const Crop = require("/models/crop.js");
const User = require("/models/user.js");

const path = require("path");
