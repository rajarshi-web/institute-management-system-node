const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// Models
const User = require("../model/userModel");
const Bid = require("../model/bidModel");
const mongoose = require('mongoose');


class AdminController {

  async dashboard(req, res) {
    try {
      res.render("admin/dashboard", {
        admin: req.user
      });
    } catch (error) {
      console.log(error);
    }
  }

  async login(req,res){
    try {
      res.render("admin/adminLogin", {});
    } catch (error) {
      console.log(error);
    }
  }

 async loginCreate(req, res) {
    try {
      console.log(req.body);
      // Get user input
      const { email, password } = req.body;
      //console.log(req.body);
      // Validate user input
      if (!(email && password)) {
        console.log("All input is required");
        return res.redirect("/admin");
      }
      // Validate if user exist in our database
      const user = await User.findOne({ email });
      console.log(user);
      if (user && user.isAdmin==true && (await bcrypt.compare(password, user.password))) {
        // Create token
        const tokendata = await jwt.sign(
          { user_id: user._id, name: user.name, email: user.email },
          process.env.JWT_SECRET_ADMIN,
          {
            expiresIn: "8h",
          }
        );
        console.log(tokendata);
        if (tokendata) {
          res.cookie("adminToken", tokendata);
          return res.redirect("/admin/dashboard");
        } else {
          console.log("login failed123");
        }
      }
    } catch (err) {
      console.log(err);
    }
  }

   async adminLogout(req,res){
    try{
        res.clearCookie('adminToken')
        req.session.destroy(() => {
            return res.redirect('/admin')
        })
    }catch(error){
        console.log(error);
    }

  }

  async users(req,res){
      try {
              const page = parseInt(req.query.page) || 1;
              const limit = 2;

              const aggregate = User.aggregate([
                { $sort: { createdAt: -1 } }
              ]);

              const result = await User.aggregatePaginate(aggregate, {
                page,
                limit
              });

              return res.render("admin/users/index", {
                title: "Users List",
                admin: req.user,
                users: result.docs,
                pagination: result
              });
        } catch (error) {
            console.log(error);
            res.status(500).send("Server Error");
        }
      }

      // SHOW CREATE USER FORM
    async userCreateForm(req, res) {
        try {
            res.render("admin/users/create", {
                title: "Add User",
                admin: req.user
            });
        } catch (error) {
            console.log(error);
        }
    }

    // CREATE USER
    async userCreate(req, res) {
        try {
            const { name, email, phone, password, role } = req.body;

            const hashedPassword = await bcrypt.hash(password, 10);

            await User.create({
                name,
                email,
                phone,
                role,
                password: hashedPassword
            });

            return res.redirect("/admin/users");

        } catch (error) {
            console.log(error);
            res.status(500).send("Create user failed");
        }
    }

    // SHOW EDIT FORM
    async userEditForm(req, res) {
        try {
            
            const user = await User.findById(req.params.id);
            console.log(user);
            
            res.render("admin/users/edit", {
                title: "Edit User",
                admin: req.user,
                user
            });

        } catch (error) {
            console.log(error);
            res.status(500).send("Edit page load failed");
        }
    }

    // UPDATE USER
    async userUpdate(req, res) {
        try {
            const { name, email, phone, role } = req.body;

            await User.findByIdAndUpdate(req.params.id, {
                name,
                email,
                phone,
                role
            });

            res.redirect("/admin/users");

        } catch (error) {
            console.log(error);
            res.status(500).send("Update failed");
        }
    }

    // DELETE USER
    async userDelete(req, res) {
        try {
            await User.findByIdAndDelete(req.params.id);
            res.redirect("/admin/users");
        } catch (error) {
            console.log(error);
            res.status(500).send("Delete error");
        }
    }
}

module.exports = new AdminController();
