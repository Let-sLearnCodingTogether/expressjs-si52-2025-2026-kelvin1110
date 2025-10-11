export const publicProfilekelvin= (req, res) => {
    const username = req.params.username
    res.render('public-profilekelvin', {
        title: username,
        username: username,
        bio: "Hiduplah Seperti Coding yang tidak bisa di tebak salahnya dimana sama seperti pria yang selalu berusaha memberikan yang terbaik namun selalu salah dimata nya"
    })
}
