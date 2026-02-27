import Company from "../models/company.model.js";

export const getAllCompanies = async (req, res) => {
  const companies = await Company.find();
  res.json(companies);
};

export const getCompanyById = async (req, res) => {
  const company = await Company.findById(req.params.id);
  res.json(company);
};

export const createCompany = async (req, res) => {
  const company = new Company(req.body);
  await company.save();
  res.json(company);
};