const groupModel = require('../models/group');

exports.createGroup = async (req, res) => {
    try {
      const {groupName, contributionAmount, contributionFrequency, payoutFrequency, describeGroup, totalMembers}   = req.body;


      const group = new groupModel({
        groupName,
        contributionAmount,
        contributionFrequency,
        payoutFrequency,
        describeGroup,
        totalMembers,
        createdBy: req.user.id
      })
     

      group.members.push(req.user.id)
      await group.save()

      res.status(201).json({
        message: 'Group created succesfullly',
        data: group
      })
    } catch (error) {
        console.log(error.message)
        res.status(400).json({
            message: 'Something went wrong'
        })
    }
}

exports.getAll = async(req, res) => {
  try {
    const allGroups = await groupModel.find().populate('members', 'fullName')
  res.status(200).json({
    message: 'Groups found',
    data: allGroups
  })
  } catch (error) {
    console.log(error.message)
    res.status(500).json({
      message: 'something went wrong'
    })
  } 
}

exports.getOne = async(req, res)=> {
  try {
    const getGroup = await groupModel.findOne().select('members groupName totalMembers')
    res.status(200).json({
      message: 'One group gotten successfully',
      data: getGroup
    })
  } catch (error) {
    console.log(error.message)
    res.status(500).json({
      message: 'something went wrong'
    })
  }
}

exports.removeMemberFromGroup = async(req, res) =>{
    try {
        // Get the logged in user ID from the request user
        const { id } = req.user;
        // Get the group and member ID from the params
        const { groupId, memberId } = req.params;
        //check if group exists
        const group = await groupModel.findById(groupId);
        if(!group){
            return res.status(404).json({
                message: 'Group not found'
            })
        }
        //Check if the person trying to remove a member is the admin
        if (group.createdBy.toString() !== id){
            return res.status(403).json({
                message: 'Unauthorized Access, Not an admin'
            })
        }

        //check if the member to be removed is the admin
        if(group.createdBy.toString() === memberId){
            return res.status(403).json({
                message: 'Unauthorized Access, Cannot remove admin'
            })
        }

        //Check if member belongs to group
        const memberIndex = group.members.findIndex((element) => element.toString() === memberId);
        if(memberIndex == -1) {
            return res.status(404).json({
                message: 'User is not a member of this group'
            })
        }

        //Remove a member from the group
        group.members.splice(memberIndex, 1);

        // Save changes to the database
        await group.save();

        //Send a success response
        res.status(200).json({
            message: 'Member removed successfully',
            data: group
        })
        
    } catch (error) {
       console.log(error.message)
       res.status(500).json({
        message: 'Something went wrong'
       }) 
    }
}
