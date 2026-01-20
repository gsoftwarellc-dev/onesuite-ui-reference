import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  Mail,
  Phone,
  Calendar,
  Building2,
  Award,
  TrendingUp,
  Upload,
  FileText,
  X,
  Save,
  Camera,
  ArrowLeft,
  Bell,
  LogOut,
  CheckCircle,
  Eye,
  Download,
} from 'lucide-react';

export function ConsultantProfile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [uploadedDocuments, setUploadedDocuments] = useState([
    { id: 1, name: 'Employment_Contract.pdf', type: 'Contract', size: '245 KB', uploadDate: '2023-06-15' },
    { id: 2, name: 'NRIC_Copy.pdf', type: 'NRIC', size: '128 KB', uploadDate: '2023-06-15' },
  ]);

  const [formData, setFormData] = useState({
    salesId: 'EMP-001',
    fullName: 'John Doe',
    contactNumber: '+65 9123 4567',
    dob: '1990-05-15',
    email: 'john.doe@company.com',
    team: 'Advisory Team A',
    rank: 'Senior Consultant',
    tier: 'Tier 2',
    tieringPercentage: '25',
    joinDate: '2023-06-15',
    lastPromotion: '2025-01-01',
    address: '123 Robinson Road, #10-01, Singapore 068898',
    emergencyContact: 'Jane Doe',
    emergencyPhone: '+65 9876 5432',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoUpload = () => {
    // Simulate photo upload
    setProfilePhoto('https://via.placeholder.com/150');
  };

  const handleDocumentUpload = (type: string) => {
    // Simulate document upload
    const newDoc = {
      id: uploadedDocuments.length + 1,
      name: `${type}_Document.pdf`,
      type: type,
      size: '156 KB',
      uploadDate: new Date().toISOString().split('T')[0],
    };
    setUploadedDocuments([...uploadedDocuments, newDoc]);
  };

  const handleRemoveDocument = (id: number) => {
    setUploadedDocuments(uploadedDocuments.filter(doc => doc.id !== id));
  };

  const handleSave = () => {
    console.log('Saving profile:', formData);
    setIsEditing(false);
    setShowSuccessMessage(true);
    setTimeout(() => setShowSuccessMessage(false), 3000);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset form data to original values if needed
  };

  return (
    <div className="min-h-screen bg-[#F4F4F4] flex">
      {/* Left Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-6 border-b border-gray-200">
          <Link to="/" className="text-xl text-gray-900 hover:text-[#F4323D]">
            One Suite Advisory
          </Link>
        </div>

        <div className="p-4">
          <Link
            to="/dashboard"
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl">My Profile</h1>
              <p className="text-sm text-gray-600">Manage your personal and employment information</p>
            </div>
            <div className="flex items-center gap-4">
              <button className="p-2 text-gray-600 hover:text-gray-900">
                <Bell className="w-6 h-6" />
              </button>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#F4323D] rounded-full flex items-center justify-center">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm text-gray-900">John Doe</p>
                  <p className="text-xs text-gray-600">Consultant</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Success Message */}
        {showSuccessMessage && (
          <div className="mx-6 mt-6 bg-green-50 border border-green-200 rounded-lg p-4 flex items-center gap-3">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <p className="text-sm text-green-800">Profile updated successfully!</p>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          <div className="max-w-5xl mx-auto space-y-6">
            {/* Profile Photo Section */}
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-xl mb-1">Profile Photo</h2>
                  <p className="text-sm text-gray-600">Update your profile picture</p>
                </div>
                {!isEditing && (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm"
                  >
                    Edit Profile
                  </button>
                )}
              </div>

              <div className="flex items-center gap-6">
                <div className="relative">
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Profile"
                      className="w-32 h-32 rounded-full object-cover border-4 border-gray-100"
                    />
                  ) : (
                    <div className="w-32 h-32 bg-[#F4323D] bg-opacity-10 rounded-full flex items-center justify-center border-4 border-gray-100">
                      <User className="w-16 h-16 text-[#F4323D]" />
                    </div>
                  )}
                  {isEditing && (
                    <button
                      onClick={handlePhotoUpload}
                      className="absolute bottom-0 right-0 w-10 h-10 bg-[#F4323D] text-white rounded-full flex items-center justify-center hover:bg-[#d62d37] transition-colors shadow-lg"
                    >
                      <Camera className="w-5 h-5" />
                    </button>
                  )}
                </div>
                <div>
                  <h3 className="mb-2">{formData.fullName}</h3>
                  <p className="text-sm text-gray-600 mb-1">{formData.rank}</p>
                  <p className="text-sm text-gray-500">{formData.salesId}</p>
                  {isEditing && (
                    <p className="text-xs text-gray-500 mt-3">
                      Recommended: Square image, at least 400x400px
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl mb-6">Personal Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Sales ID <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Award className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="salesId"
                      value={formData.salesId}
                      onChange={handleChange}
                      disabled
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-gray-50"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">System generated (read-only)</p>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={`w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] ${
                        !isEditing ? 'bg-gray-50' : ''
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={`w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] ${
                        !isEditing ? 'bg-gray-50' : ''
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Contact Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={`w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] ${
                        !isEditing ? 'bg-gray-50' : ''
                      }`}
                    />
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Date of Birth <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={`w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] ${
                        !isEditing ? 'bg-gray-50' : ''
                      }`}
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label className="block mb-2 text-sm text-gray-700">Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    disabled={!isEditing}
                    rows={2}
                    className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] resize-none ${
                      !isEditing ? 'bg-gray-50' : ''
                    }`}
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">Emergency Contact Name</label>
                  <input
                    type="text"
                    name="emergencyContact"
                    value={formData.emergencyContact}
                    onChange={handleChange}
                    disabled={!isEditing}
                    className={`w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] ${
                      !isEditing ? 'bg-gray-50' : ''
                    }`}
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">Emergency Contact Number</label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="tel"
                      name="emergencyPhone"
                      value={formData.emergencyPhone}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={`w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] ${
                        !isEditing ? 'bg-gray-50' : ''
                      }`}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Employment Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl mb-6">Employment Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Team <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Building2 className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      name="team"
                      value={formData.team}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className={`w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] appearance-none ${
                        !isEditing ? 'bg-gray-50' : ''
                      }`}
                    >
                      <option>Advisory Team A</option>
                      <option>Advisory Team B</option>
                      <option>Strategy Team A</option>
                      <option>Strategy Team B</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Rank <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Award className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      name="rank"
                      value={formData.rank}
                      onChange={handleChange}
                      disabled
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] appearance-none bg-gray-50"
                    >
                      <option>Junior Consultant</option>
                      <option>Consultant</option>
                      <option>Senior Consultant</option>
                      <option>Principal Consultant</option>
                    </select>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Managed by HR (read-only)</p>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Tier <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <TrendingUp className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      name="tier"
                      value={formData.tier}
                      onChange={handleChange}
                      disabled
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] appearance-none bg-gray-50"
                    >
                      <option>Tier 1</option>
                      <option>Tier 2</option>
                      <option>Tier 3</option>
                      <option>Tier 4</option>
                    </select>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Managed by HR (read-only)</p>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">
                    Tiering Percentage <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <TrendingUp className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      name="tieringPercentage"
                      value={`${formData.tieringPercentage}%`}
                      disabled
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-gray-50"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Commission rate (read-only)</p>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">Join Date</label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="joinDate"
                      value={formData.joinDate}
                      onChange={handleChange}
                      disabled
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-gray-50"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">System record (read-only)</p>
                </div>

                <div>
                  <label className="block mb-2 text-sm text-gray-700">Last Promotion</label>
                  <div className="relative">
                    <Calendar className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="date"
                      name="lastPromotion"
                      value={formData.lastPromotion}
                      onChange={handleChange}
                      disabled
                      className="w-full pl-11 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F4323D] bg-gray-50"
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">System record (read-only)</p>
                </div>
              </div>

              <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-sm text-blue-900">
                  <strong>Note:</strong> Rank, Tier, Join Date, and Last Promotion are managed by HR and cannot be edited directly. Please contact HR for any changes.
                </p>
              </div>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl mb-6">Documents & Attachments</h2>

              {/* Uploaded Documents */}
              <div className="mb-6">
                <h3 className="text-sm mb-3">Current Documents</h3>
                <div className="space-y-3">
                  {uploadedDocuments.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg p-4"
                    >
                      <div className="flex items-center gap-3 flex-1">
                        <div className="w-10 h-10 bg-[#F4323D] bg-opacity-10 rounded-lg flex items-center justify-center">
                          <FileText className="w-5 h-5 text-[#F4323D]" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-sm text-gray-900">{doc.name}</p>
                            <span className="px-2 py-0.5 bg-blue-100 text-blue-800 rounded text-xs">
                              {doc.type}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500">
                            {doc.size} • Uploaded on {doc.uploadDate}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                          <Download className="w-4 h-4" />
                        </button>
                        {isEditing && (
                          <button
                            onClick={() => handleRemoveDocument(doc.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Upload New Documents */}
              {isEditing && (
                <div className="space-y-4">
                  <h3 className="text-sm mb-3">Upload New Documents</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2 text-sm text-gray-700">
                        Employment Contract
                      </label>
                      <button
                        onClick={() => handleDocumentUpload('Contract')}
                        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#F4323D] transition-colors"
                      >
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Click to upload contract</p>
                        <p className="text-xs text-gray-500 mt-1">PDF, DOC up to 10MB</p>
                      </button>
                    </div>

                    <div>
                      <label className="block mb-2 text-sm text-gray-700">
                        NRIC / ID Document
                      </label>
                      <button
                        onClick={() => handleDocumentUpload('NRIC')}
                        className="w-full border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#F4323D] transition-colors"
                      >
                        <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-sm text-gray-600">Click to upload NRIC</p>
                        <p className="text-xs text-gray-500 mt-1">PDF, JPG, PNG up to 5MB</p>
                      </button>
                    </div>
                  </div>

                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <p className="text-sm text-yellow-900">
                      <strong>Important:</strong> Please ensure all documents are clear and legible. NRIC should have personal information visible.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            {isEditing && (
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex gap-4">
                  <button
                    onClick={handleSave}
                    className="flex-1 bg-[#F4323D] text-white px-6 py-3 rounded-lg hover:bg-[#d62d37] transition-colors flex items-center justify-center gap-2"
                  >
                    <Save className="w-5 h-5" />
                    <span>Save Changes</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}