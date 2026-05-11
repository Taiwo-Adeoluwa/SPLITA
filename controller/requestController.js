const requestModel = require('../models/groupRequest');
const groupModel = require('../models/group');
const userModel = require('../models/user');

exports.createRequest = async(req, res) =>{
    try {
        //Get the user ID from the request user
        const {id} = req.user;
        //Get the group ID from the params
        const {groupId} = req.params;
        //Check if group exists
        const group = await groupModel.findById(groupId);
        if(!group) {
            return res.status(404).json({
                message: 'Group not found'
            })
        }

        //Check if user is already a member of the group
        const CheckMembership = group.members.find(member => member.toString() === id);
        if(CheckMembership) {
            return res.status(400).json({
                message: 'You are already a member of this group'
            })
        }
        //Find user and check if user still exists
        const user = await userModel.findById(id);
        if(!user){
            return res.status(404).json({
                message: 'User not found'
            })
        }

        //check if user has already sent a request to join the group
        const pendingRequest = await requestModel.findOne({groupId, userId: id, status: 'Pending'});
        if(pendingRequest) {
            return res.status(400).json({
                message: 'You have already sent a request to join this group'
            })
        }
        //Create an instance of the group rerquest
        const request = new requestModel({
            groupId,
            groupName: group.groupName,
            userId: id,
            userInfo: user.fullName
        });

        //save changes to the database
        await request.save();

        //Send a success response
        res.status(200).json({
            message: 'Request sent successfully',
            data: request
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.allRequestForAdmin = async (req, res) =>{
    try {
        //Get the loggedin user's ID from the request user
        const { id } = req.user;
        const {groupId} = req.params;

        //Find the group and confirm if the Admin ID matches the group ID
        const group = await groupModel.findById(groupId)
        if(!group){
            return res.status(404).json({
                message: 'Group not found'
            })
        }

        //Check if the person trying to see the result is the Admin
        if(group.createdBy.toString() !== id) {
            return res.status(403).json({
                message: 'Unauthorized to view request, Not an admin'
            })
        }

        //Find all requests for the group and group admin
        //const requests = await requestModel.find({groupId, userId: id});
        const requests = await requestModel.find({ groupId });

        //send a success response
        res.status(200).json({
            message: 'All requests found',
            data: requests
        })

    } catch (error) {
       res.status(500).json({
        message: error.message
       }) 
    }
}

exports.acceptRequest = async (req, res)=>{
    try {
        //Get the Admin ID from the request user
        const adminId = req.user.id;
        //Get the request ID from the params
        const {requestId} = req.params;
        //check if request exists
        const request = await requestModel.findById(requestId)
        if(!request){
            return res.status(404).json({
                message: 'Request not found'
            })
        }
        console.log(request);

        if (request.status === 'Accepted' || request.status === 'Rejected') {
            return res.status(400).json({
                message: 'Request already processed'
            })
        }

        //Find the group and confirm if the Admin ID matches the group ID
        const group = await groupModel.findById(request.groupId)
        if(!group) {
            return res.status(404).json({
                message: 'Group not found'
            })
        }

        //Confirm the admin ID
        if(group.createdBy.toString() !== adminId){
            return res.status(403).json({
                message: 'Unauthorized: Not an admin'
            })
        }

        // Add the user to the group and update the status of the request
        group.members.push(request.userId);
        request.status = 'Accepted';

        // Save changes in the database
        await group.save();
        await request.save();

        //Send a success response
        res.status(200).json({
            message: 'Request Accepted successfully',
            data: request
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

exports.rejectRequest = async (req, res) =>{
    try {
        //Get the Admin ID from the request user
        const adminId = req.user.id;
        //Get the request ID from the params
        const {requestId} = req.params;
        //check if request exists
        const request = await requestModel.findById(requestId)
        if(!request){
            return res.status(404).json({
                message: 'Request not found'
            })
        }

        if (request.status === 'Accepted' || request.status === 'Rejected') {
            return res.status(400).json({
                message: 'Request already processed',
            })
        }

        //Find the group and confirm if the Admin ID matches the group ID
        const group = await groupModel.findById(request.groupId)
        if(!group) {
            return res.status(404).json({
                message: 'Group not found'
            })
        }

        //Confirm the admin ID
        if(group.createdBy.toString() !== adminId){
            return res.status(403).json({
                message: 'Unauthorized: Not an admin'
            })
        }

        // Add the user to the group and update the status of the request
        request.status = 'Rejected';

        // Save changes in the database
        await request.save();

        //Send a success response
        res.status(200).json({
            message: 'Request Rejected successfully',
            data: request
        })

    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}

