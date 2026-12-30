
import { db } from '../prisma/db.ts';

// CREATE BRANCH (SUPER ADMIN ONLY)
export const createBranch = async (req, res) => {
  try {
    const { name, location, address, phone } = req.body || {};

    if (!name || !location) {
      return res.status(400).json({
        message: 'Branch name and location are required.'
      });
    }

    const branch = await db.orm.public.Branch.create({
      name: name.trim(),
      location: location.trim(),
      address: address?.trim() || null,
      phone: phone?.trim() || null,
      isActive: true,
      updatedAt: new Date()
    });

    return res.status(201).json({
      message: 'Branch created successfully!',
      branch
    });

  } catch (error) {
    console.error('Create branch error:', error);

    return res.status(500).json({
      message: 'Something went wrong while creating the branch.'
    });
  }
};

// GET ALL BRANCHES (SUPER ADMIN ONLY)
export const getAllBranches = async (req, res) => {
  try {
    const branches = await db.orm.public.Branch.all();

    return res.status(200).json({
      message: 'Branches retrieved successfully!',
      totalBranches: branches.length,
      branches
    });

  } catch (error) {
    console.error('Get branches error:', error);

    return res.status(500).json({
      message: 'Something went wrong while retrieving branches.'
    });
  }
};


// UPDATE BRANCH (SUPER ADMIN ONLY)
export const updateBranch = async (req, res) => {
  try {
    const branchId = Number(req.params.id);
    const { name, location, address, phone } = req.body || {};

    if (!Number.isInteger(branchId) || branchId <= 0) {
      return res.status(400).json({
        message: 'Invalid branch ID.'
      });
    }

    if (
      name === undefined &&
      location === undefined &&
      address === undefined &&
      phone === undefined
    ) {
      return res.status(400).json({
        message: 'Provide at least one field to update.'
      });
    }

    const updates = {};

    if (name !== undefined) {
      if (typeof name !== 'string' || !name.trim()) {
        return res.status(400).json({
          message: 'Invalid branch name.'
        });
      }
      updates.name = name.trim();
    }

    if (location !== undefined) {
      if (typeof location !== 'string' || !location.trim()) {
        return res.status(400).json({
          message: 'Invalid branch location.'
        });
      }
      updates.location = location.trim();
    }

    if (address !== undefined) {
      if (address !== null && typeof address !== 'string') {
        return res.status(400).json({
          message: 'Invalid address.'
        });
      }
      updates.address = address?.trim() || null;
    }

    if (phone !== undefined) {
      if (phone !== null && typeof phone !== 'string') {
        return res.status(400).json({
          message: 'Invalid phone number.'
        });
      }
      updates.phone = phone?.trim() || null;
    }

    updates.updatedAt = new Date();

    const updatedBranch = await db.orm.public.Branch
      .where({ id: branchId })
      .updateFirst(updates);

    if (!updatedBranch) {
      return res.status(404).json({
        message: 'Branch not found.'
      });
    }

    return res.status(200).json({
      message: 'Branch updated successfully!',
      branch: updatedBranch
    });

  } catch (error) {
    console.error('Update branch error:', error);

    return res.status(500).json({
      message: 'Something went wrong while updating the branch.'
    });
  }
};

