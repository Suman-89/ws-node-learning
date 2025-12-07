const studentModel = require("../model/studentModel");
const student = require("../model/studentModel");

class studentApiController {
  async createStudent(req, res) {
    // console.log(req.body)
    try {
      const { name, email, phone, address } = req.body;

      const studentData = new studentModel({
        name,
        email,
        phone,
        address,
      });

      const data = await studentData.save();

      if (data) {
        return res.status(200).json({
          success: true,
          message: "Student Created Successfully",
          data: data,
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getStudent(req, res) {
    try {
      const data = await studentModel.find();
      if (data) {
        return res.status(201).json({
          success: true,
          total: data.length,
          data: data,
          message: "Data fetched successfully",
        });
      }
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }
  async getSingleData(req, res) {
    try {
      const id = req.params.id;
      const singleData = await studentModel.findById(id);
      if (singleData) {
        return res.status(201).json({
          success: true,
          data: singleData,
          message: "Data fetched successfully",
        });
      }
    } catch (error) {
      return res.status(404).json({
        success: false,
        message: error.message,
      });
    }
  }
  async updateStudent(req, res) {
    try {
      const id = req.params.id;
      const updatedData = await studentModel.findByIdAndUpdate(id, req.body);
      if (updatedData) {
        return res.status(200).json({
          success: true,
          message: "Student data is updated successfully",
        });
      }
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
  async deleteStudent (req,res) {
    try {
        const id = req.params.id;
        const deleteData = await studentModel.findByIdAndDelete(id);
        if(deleteData) {
            return res.status(200).json({
                success: true,
                message:"Data deleted successfully"
            })
        }
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
  }
}

module.exports = new studentApiController();
