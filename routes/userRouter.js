const express = require('express');
const {newUser, allUser, oneUser, updateUser,deleteuser } = require('../controllers/controllers');

const router = require("express").Router();

router.post("/user", newUser);

router.get('/user', allUser);

router.get('/user/:id', oneUser);

router.patch('/user/:id', updateUser);

router.delete('/user/:id',deleteuser)

module.exports = router