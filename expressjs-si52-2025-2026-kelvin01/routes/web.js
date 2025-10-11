import express from "express"
import * as profilecontroller from "../controller/profileController.js"
import * as profilekelv from "../controller/profilekelv.js"

const web = express.Router()

web.get('/', (req, res) => {
    res.render('index')
})
web.get('/:username',profilecontroller.publicProfile)

web.get('/:username',profilekelv. publicProfilekelv)

export default web