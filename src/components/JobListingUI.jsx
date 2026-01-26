import React, { useState, useMemo } from 'react';
import { Search, MapPin, Briefcase, Building2, X, CheckCircle } from 'lucide-react';

// Mock job data
const MOCK_JOBS = [
  { id: 1, title: "Frontend Intern", company: "Tata Consultancy Services", location: "Remote", type: "Internship" },
  { id: 2, title: "Backend Developer", company: "Infosys", location: "Bengaluru", type: "Full-time" },
  { id: 3, title: "UI/UX Designer", company: "Zoho Corporation", location: "Chennai", type: "Full-time" },
  { id: 4, title: "Data Science Intern", company: "Wipro", location: "Remote", type: "Internship" },
  { id: 5, title: "Full Stack Developer", company: "Flipkart", location: "Bengaluru", type: "Full-time" },
  { id: 6, title: "Mobile App Developer", company: "Paytm", location: "Noida", type: "Full-time" },
  { id: 7, title: "DevOps Intern", company: "HCL Technologies", location: "Remote", type: "Internship" },
  { id: 8, title: "Product Manager", company: "Reliance Jio", location: "Mumbai", type: "Full-time" },
  { id: 9, title: "QA Engineer", company: "Tech Mahindra", location: "Pune", type: "Full-time" },
  { id: 10, title: "Marketing Intern", company: "Byjus", location: "Bengaluru", type: "Internship" },

  { id: 11, title: "Software Engineer", company: "Persistent Systems", location: "Pune", type: "Full-time" },
  { id: 12, title: "Content Writer Intern", company: "Times Internet", location: "Remote", type: "Internship" },
  { id: 13, title: "Cloud Engineer", company: "LTIMindtree", location: "Hyderabad", type: "Full-time" },
  { id: 14, title: "AI/ML Intern", company: "Fractal Analytics", location: "Mumbai", type: "Internship" },
  { id: 15, title: "Java Developer", company: "Cognizant", location: "Chennai", type: "Full-time" },
  { id: 16, title: "React Developer", company: "Zensar Technologies", location: "Pune", type: "Full-time" },
  { id: 17, title: "Business Analyst", company: "Accenture India", location: "Gurugram", type: "Full-time" },
  { id: 18, title: "Cyber Security Intern", company: "Quick Heal", location: "Pune", type: "Internship" },
  { id: 19, title: "Data Analyst", company: "Mu Sigma", location: "Bengaluru", type: "Full-time" },
  { id: 20, title: "HR Intern", company: "ICICI Bank", location: "Mumbai", type: "Internship" },

  { id: 21, title: "System Engineer", company: "Capgemini India", location: "Noida", type: "Full-time" },
  { id: 22, title: "Android Developer", company: "Swiggy", location: "Bengaluru", type: "Full-time" },
  { id: 23, title: "Technical Support Engineer", company: "Red Hat India", location: "Pune", type: "Full-time" },
  { id: 24, title: "Digital Marketing Executive", company: "Zomato", location: "Gurugram", type: "Full-time" },
  { id: 25, title: "Python Developer Intern", company: "Freshworks", location: "Chennai", type: "Internship" },
  { id: 26, title: "DevOps Engineer", company: "PhonePe", location: "Bengaluru", type: "Full-time" },
  { id: 27, title: "UI Developer", company: "Mindtree", location: "Bengaluru", type: "Full-time" },
  { id: 28, title: "Operations Intern", company: "Ola", location: "Bengaluru", type: "Internship" },
  { id: 29, title: "Software Tester", company: "TCS iON", location: "Mumbai", type: "Full-time" },
  { id: 30, title: "MERN Stack Intern", company: "UpGrad", location: "Remote", type: "Internship" },
];


const JobListingApp = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [typeFilter, setTypeFilter] = useState('All');
  const [sortAlphabetically, setSortAlphabetically] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [applications, setApplications] = useState([]);
  
  // Form state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    resume: null,
    coverLetter: '',
    experience: '',
  });
  
  const [formErrors, setFormErrors] = useState({});

  // Extract unique locations and types
  const locations = useMemo(() => {
    const uniqueLocations = [...new Set(MOCK_JOBS.map(job => job.location))];
    return ['All', ...uniqueLocations.sort()];
  }, []);

  const jobTypes = ['All', 'Internship', 'Full-time'];

  // Filter and sort jobs
  const filteredJobs = useMemo(() => {
    let jobs = MOCK_JOBS.filter(job => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesLocation = locationFilter === 'All' || job.location === locationFilter;
      const matchesType = typeFilter === 'All' || job.type === typeFilter;
      return matchesSearch && matchesLocation && matchesType;
    });

    if (sortAlphabetically) {
      jobs = [...jobs].sort((a, b) => a.title.localeCompare(b.title));
    }

    return jobs;
  }, [searchTerm, locationFilter, typeFilter, sortAlphabetically]);

  // Highlight search term in title
  const highlightText = (text, highlight) => {
    if (!highlight.trim()) return text;
    
    const regex = new RegExp(`(${highlight})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <span key={index} className="bg-yellow-200 font-semibold">{part}</span>
      ) : (
        part
      )
    );
  };

  // Open application modal
  const handleApplyClick = (job) => {
    setSelectedJob(job);
    setShowModal(true);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      resume: null,
      coverLetter: '',
      experience: '',
    });
    setFormErrors({});
  };

  // Close modal
  const closeModal = () => {
    setShowModal(false);
    setSelectedJob(null);
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Handle file upload
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setFormErrors(prev => ({
          ...prev,
          resume: 'File size must be less than 5MB'
        }));
        return;
      }
      setFormData(prev => ({
        ...prev,
        resume: file
      }));
      setFormErrors(prev => ({
        ...prev,
        resume: ''
      }));
    }
  };

  // Validate form
  const validateForm = () => {
    const errors = {};
    
    if (!formData.fullName.trim()) {
      errors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Email is invalid';
    }
    
    if (!formData.phone.trim()) {
      errors.phone = 'Phone number is required';
    } else if (!/^\+?[\d\s-()]+$/.test(formData.phone)) {
      errors.phone = 'Phone number is invalid';
    }
    
    if (!formData.resume) {
      errors.resume = 'Resume is required';
    }
    
    if (!formData.experience) {
      errors.experience = 'Please select your experience level';
    }
    
    return errors;
  };

  // Submit application
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const errors = validateForm();
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    // Simulate application submission
    const application = {
      id: applications.length + 1,
      jobId: selectedJob.id,
      jobTitle: selectedJob.title,
      company: selectedJob.company,
      ...formData,
      submittedAt: new Date().toISOString(),
    };
    
    setApplications(prev => [...prev, application]);
    setShowModal(false);
    setShowSuccess(true);
    
    // Hide success message after 5 seconds
    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  // Check if user has already applied
  const hasApplied = (jobId) => {
    return applications.some(app => app.jobId === jobId);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Job Listings</h1>
          <p className="text-gray-600 mt-1">Find your next opportunity</p>
        </div>
      </header>

      {/* Success Message */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 bg-green-50 border border-green-200 rounded-lg shadow-lg p-4 max-w-md">
          <div className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 mr-3 shrink-0" />
                <div>
              <h3 className="font-semibold text-green-900">Application Submitted!</h3>
              <p className="text-sm text-green-700 mt-1">
                Your application has been successfully submitted. We'll get back to you soon!
              </p>
            </div>
            <button
              onClick={() => setShowSuccess(false)}
              className="ml-4 text-green-600 hover:text-green-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          {/* Search Bar */}
          <div className="mb-4">
            <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
              Search by Job Title
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="search"
                type="text"
                placeholder="e.g. Frontend Developer"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Filters Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                Location
              </label>
              <select
                id="location"
                value={locationFilter}
                onChange={(e) => setLocationFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {locations.map(location => (
                  <option key={location} value={location}>{location}</option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-2">
                Job Type
              </label>
              <select
                id="type"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {jobTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-2 flex items-end">
              <label className="flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={sortAlphabetically}
                  onChange={(e) => setSortAlphabetically(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <span className="ml-2 text-sm text-gray-700">Sort alphabetically by title</span>
              </label>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold">{filteredJobs.length}</span> of {MOCK_JOBS.length} jobs
              {applications.length > 0 && (
                <span className="ml-4 text-blue-600">
                  • {applications.length} application{applications.length !== 1 ? 's' : ''} submitted
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Job Cards Grid */}
        {filteredJobs.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredJobs.map(job => (
              <div
                key={job.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow p-6 border border-gray-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  {highlightText(job.title, searchTerm)}
                </h3>
                
                <div className="space-y-2">
                  <div className="flex items-center text-gray-600">
                    <Building2 className="w-4 h-4 mr-2 shrink-0" />
                    <span className="text-sm">{job.company}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <MapPin className="w-4 h-4 mr-2 shrink-0" />
                    <span className="text-sm">{job.location}</span>
                  </div>
                  
                  <div className="flex items-center text-gray-600">
                    <Briefcase className="w-4 h-4 mr-2 shrink-0" />
                    <span className={`text-sm px-2 py-1 rounded-full ${
                      job.type === 'Internship' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {job.type}
                    </span>
                  </div>
                </div>

                {hasApplied(job.id) ? (
                  <button
                    disabled
                    className="mt-4 w-full bg-gray-300 text-gray-600 font-medium py-2 px-4 rounded-lg cursor-not-allowed flex items-center justify-center"
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Applied
                  </button>
                ) : (
                  <button
                    onClick={() => handleApplyClick(job)}
                    className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-gray-500 text-lg">No jobs found matching your criteria.</p>
            <p className="text-gray-400 text-sm mt-2">Try adjusting your filters or search term.</p>
          </div>
        )}
      </main>

      {/* Application Modal */}
      {showModal && selectedJob && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-40">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Apply for Position</h2>
                <p className="text-sm text-gray-600 mt-1">
                  {selectedJob.title} at {selectedJob.company}
                </p>
              </div>
              <button
                onClick={closeModal}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Body */}
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              {/* Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.fullName ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="John Doe"
                />
                {formErrors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.fullName}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.email ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="john@example.com"
                />
                {formErrors.email && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.phone ? 'border-red-500' : 'border-gray-300'
                  }`}
                  placeholder="+1 (555) 123-4567"
                />
                {formErrors.phone && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.phone}</p>
                )}
              </div>

              {/* Experience Level */}
              <div>
                <label htmlFor="experience" className="block text-sm font-medium text-gray-700 mb-1">
                  Experience Level <span className="text-red-500">*</span>
                </label>
                <select
                  id="experience"
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.experience ? 'border-red-500' : 'border-gray-300'
                  }`}
                >
                  <option value="">Select experience level</option>
                  <option value="entry">Entry Level (0-2 years)</option>
                  <option value="mid">Mid Level (2-5 years)</option>
                  <option value="senior">Senior Level (5+ years)</option>
                </select>
                {formErrors.experience && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.experience}</p>
                )}
              </div>

              {/* Resume Upload */}
              <div>
                <label htmlFor="resume" className="block text-sm font-medium text-gray-700 mb-1">
                  Resume/CV <span className="text-red-500">*</span>
                </label>
                <input
                  type="file"
                  id="resume"
                  name="resume"
                  onChange={handleFileChange}
                  accept=".pdf,.doc,.docx"
                  className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formErrors.resume ? 'border-red-500' : 'border-gray-300'
                  }`}
                />
                <p className="text-xs text-gray-500 mt-1">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
                {formData.resume && (
                  <p className="text-xs text-green-600 mt-1">✓ {formData.resume.name}</p>
                )}
                {formErrors.resume && (
                  <p className="text-red-500 text-xs mt-1">{formErrors.resume}</p>
                )}
              </div>

              {/* Cover Letter */}
              <div>
                <label htmlFor="coverLetter" className="block text-sm font-medium text-gray-700 mb-1">
                  Cover Letter (Optional)
                </label>
                <textarea
                  id="coverLetter"
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleInputChange}
                  rows="4"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us why you're a great fit for this role..."
                />
              </div>

              {/* Modal Footer */}
              <div className="flex gap-3 pt-4">
                <button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Submit Application
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobListingApp;