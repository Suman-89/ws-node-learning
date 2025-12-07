

class HomeController {
    async index(req,res){
        // res.send("Welcome to Home Page")
        res.render('home',{
            title:'Home'
        })
    }
    async about (req,res){
        res.render('about',{
            title:'About'
        });
    }
    async contact (req,res){
        res.render('contact',{
            title:'Contact'
        });
    }
}

module.exports = new HomeController();