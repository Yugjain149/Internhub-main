import React, { useState, useEffect } from 'react';
import { Building, Mail, Phone, Globe, Users, Calendar, MapPin, Camera, Save, Edit, X, Briefcase, Linkedin, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';
import EmployerDashboardLayout from './EmployerDashboardLayout';
import { Card, CardContent } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { useAuth } from '../../stores/authContext';
import { apiFetch } from '../../services/api';
import { showSuccessToast, showErrorToast } from '../../utils/toast';

interface EmployerProfile {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  companyName: string;
  companyLogoUrl?: string;
  profileImage?: string;
  companyInfo?: {
    website?: string;
    industry?: string;
    size?: string;
    founded?: string;
    description?: string;
  };
  location?: string;
  socialMedia?: {
    linkedin?: string;
    twitter?: string;
    facebook?: string;
    instagram?: string;
    youtube?: string;
  };
  createdAt: string;
}

const EmployerProfile: React.FC = () => {
  const { user } = useAuth();
  const [profile, setProfile] = useState<EmployerProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    companyName: '',
    location: '',
    website: '',
    industry: '',
    size: '',
    founded: '',
    description: '',
    linkedin: '',
    twitter: '',
    facebook: '',
    instagram: '',
    youtube: ''
  });

  useEffect(() => {
    loadProfile();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const loadProfile = async () => {
    if (!user?.id) return;
    
    try {
      setLoading(true);
      const data = await apiFetch<EmployerProfile>(`/users/${user.id}`);
      setProfile(data);
      
      // Populate form data
      setFormData({
        name: data.name || '',
        email: data.email || '',
        phone: data.phone || '',
        companyName: data.companyName || '',
        location: data.location || '',
        website: data.companyInfo?.website || '',
        industry: data.companyInfo?.industry || '',
        size: data.companyInfo?.size || '',
        founded: data.companyInfo?.founded || '',
        description: data.companyInfo?.description || '',
        linkedin: data.socialMedia?.linkedin || '',
        twitter: data.socialMedia?.twitter || '',
        facebook: data.socialMedia?.facebook || '',
        instagram: data.socialMedia?.instagram || '',
        youtube: data.socialMedia?.youtube || ''
      });
    } catch (error) {
      console.error('Error loading profile:', error);
      showErrorToast('Failed to load profile');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user?.id) return;

    if (file.size > 5 * 1024 * 1024) {
      showErrorToast('File size must be less than 5MB');
      return;
    }

    if (!file.type.startsWith('image/')) {
      showErrorToast('Please select an image file');
      return;
    }

    try {
      setUploadingLogo(true);
      const formDataObj = new FormData();
      formDataObj.append('profileImage', file);

      const token = localStorage.getItem('token');
      const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

      const response = await fetch(`${API_BASE}/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formDataObj
      });

      if (!response.ok) {
        throw new Error('Failed to upload logo');
      }

      const result = await response.json();
      setProfile(result.data);
      setImageError(false); // Reset error state on successful upload
      showSuccessToast('Company logo updated successfully');
    } catch (error) {
      console.error('Error uploading logo:', error);
      showErrorToast('Failed to upload logo');
    } finally {
      setUploadingLogo(false);
    }
  };

  const handleSave = async () => {
    if (!user?.id) return;

    try {
      setSaving(true);
      const updateData = {
        name: formData.name,
        phone: formData.phone,
        companyName: formData.companyName,
        location: formData.location,
        companyInfo: {
          website: formData.website,
          industry: formData.industry,
          size: formData.size,
          founded: formData.founded,
          description: formData.description
        },
        socialMedia: {
          linkedin: formData.linkedin,
          twitter: formData.twitter,
          facebook: formData.facebook,
          instagram: formData.instagram,
          youtube: formData.youtube
        }
      };

      const updated = await apiFetch<EmployerProfile>(`/users/${user.id}`, {
        method: 'PUT',
        body: JSON.stringify(updateData)
      });

      setProfile(updated);
      setEditing(false);
      showSuccessToast('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      showErrorToast('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        companyName: profile.companyName || '',
        location: profile.location || '',
        website: profile.companyInfo?.website || '',
        industry: profile.companyInfo?.industry || '',
        size: profile.companyInfo?.size || '',
        founded: profile.companyInfo?.founded || '',
        description: profile.companyInfo?.description || '',
        linkedin: profile.socialMedia?.linkedin || '',
        twitter: profile.socialMedia?.twitter || '',
        facebook: profile.socialMedia?.facebook || '',
        instagram: profile.socialMedia?.instagram || '',
        youtube: profile.socialMedia?.youtube || ''
      });
    }
    setEditing(false);
  };

  const getLogoUrl = (logoUrl?: string) => {
    if (!logoUrl) return null;
    if (logoUrl.startsWith('http')) return logoUrl;
    
    const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
    const baseUrl = API_BASE.replace('/api', '');
    
    // Ensure the path starts with /
    const path = logoUrl.startsWith('/') ? logoUrl : `/${logoUrl}`;
    const fullUrl = `${baseUrl}${path}`;
    
    console.log('🖼️ Image URL Construction:', {
      logoUrl,
      API_BASE,
      baseUrl,
      path,
      fullUrl
    });
    
    return fullUrl;
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const imgElement = e.currentTarget;
    console.error('❌ Failed to load company logo:', {
      src: imgElement.src,
      profileImage: profile?.profileImage,
      companyLogoUrl: profile?.companyLogoUrl
    });
    setImageError(true);
  };

  const handleImageLoad = (e: React.SyntheticEvent<HTMLImageElement>) => {
    const imgElement = e.currentTarget;
    console.log('✅ Successfully loaded company logo:', imgElement.src);
    setImageError(false);
  };

  if (loading) {
    return (
      <EmployerDashboardLayout>
        <div className="flex items-center justify-center h-screen">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </EmployerDashboardLayout>
    );
  }

  return (
    <EmployerDashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl shadow-lg">
                <Building className="w-7 h-7 text-white" />
              </div>
              Company Profile
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1 ml-12">
              Manage your company information and profile
            </p>
          </div>
          
          {!editing ? (
            <Button
              variant="primary"
              onClick={() => setEditing(true)}
              className="gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </Button>
          ) : (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleCancel}
                disabled={saving}
                className="gap-2"
              >
                <X className="w-4 h-4" />
                Cancel
              </Button>
              <Button
                variant="primary"
                onClick={handleSave}
                disabled={saving}
                className="gap-2"
              >
                <Save className="w-4 h-4" />
                {saving ? 'Saving...' : 'Save Changes'}
              </Button>
            </div>
          )}
        </div>

        {/* Profile Header Card */}
        <Card className="border-0 shadow-xl bg-gradient-to-br from-white via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-8 items-start md:items-center">
              {/* Company Logo */}
              <div className="relative group">
                <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-4xl font-bold shadow-2xl overflow-hidden">
                  {!imageError && (profile?.profileImage || profile?.companyLogoUrl) ? (
                    <img
                      src={getLogoUrl(profile.profileImage || profile.companyLogoUrl) || ''}
                      alt={profile.companyName}
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                      onLoad={handleImageLoad}
                    />
                  ) : (
                    profile?.companyName?.charAt(0).toUpperCase()
                  )}
                </div>
                {editing && (
                  <label 
                    htmlFor="logo-upload"
                    className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Camera className="w-8 h-8 text-white" />
                    <input
                      id="logo-upload"
                      type="file"
                      accept="image/*"
                      onChange={handleLogoUpload}
                      disabled={uploadingLogo}
                      className="hidden"
                      aria-label="Upload company logo"
                    />
                  </label>
                )}
                {uploadingLogo && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-2xl">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white"></div>
                  </div>
                )}
              </div>

              {/* Company Info */}
              <div className="flex-1">
                {editing ? (
                  <div className="space-y-4">
                    <Input
                      label="Company Name"
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      placeholder="Enter company name"
                      required
                    />
                    <Input
                      label="Contact Person Name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                      {profile?.companyName}
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-400">
                      {profile?.name}
                    </p>
                  </>
                )}
                
                <div className="flex flex-wrap gap-4 mt-4">
                  {profile?.companyInfo?.industry && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Briefcase className="w-4 h-4" />
                      <span>{profile.companyInfo.industry}</span>
                    </div>
                  )}
                  {profile?.location && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <MapPin className="w-4 h-4" />
                      <span>{profile.location}</span>
                    </div>
                  )}
                  {profile?.companyInfo?.size && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Users className="w-4 h-4" />
                      <span>{profile.companyInfo.size}</span>
                    </div>
                  )}
                  {profile?.companyInfo?.founded && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <Calendar className="w-4 h-4" />
                      <span>Founded {profile.companyInfo.founded}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Mail className="w-5 h-5 text-blue-600" />
              Contact Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                disabled
                icon={<Mail className="w-4 h-4" />}
              />
              
              <Input
                label="Phone Number"
                name="phone"
                type="tel"
                value={formData.phone}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="Enter phone number"
                icon={<Phone className="w-4 h-4" />}
              />
              
              <Input
                label="Location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="City, Country"
                icon={<MapPin className="w-4 h-4" />}
              />
              
              <Input
                label="Website"
                name="website"
                type="url"
                value={formData.website}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="https://company.com"
                icon={<Globe className="w-4 h-4" />}
              />
            </div>
          </CardContent>
        </Card>

        {/* Company Details */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Building className="w-5 h-5 text-blue-600" />
              Company Details
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="industry" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Industry
                </label>
                <select
                  id="industry"
                  name="industry"
                  value={formData.industry}
                  onChange={handleInputChange}
                  disabled={!editing}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed"
                >
                  <option value="">Select industry</option>
                  <option value="Technology">Technology</option>
                  <option value="Finance">Finance</option>
                  <option value="Healthcare">Healthcare</option>
                  <option value="Education">Education</option>
                  <option value="Retail">Retail</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="size" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Company Size
                </label>
                <select
                  id="size"
                  name="size"
                  value={formData.size}
                  onChange={handleInputChange}
                  disabled={!editing}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed"
                >
                  <option value="">Select size</option>
                  <option value="1-10">1-10 employees</option>
                  <option value="11-50">11-50 employees</option>
                  <option value="51-200">51-200 employees</option>
                  <option value="201-500">201-500 employees</option>
                  <option value="501-1000">501-1000 employees</option>
                  <option value="1000+">1000+ employees</option>
                </select>
              </div>
              
              <Input
                label="Year Founded"
                name="founded"
                type="text"
                value={formData.founded}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="e.g., 2020"
                icon={<Calendar className="w-4 h-4" />}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Company Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                disabled={!editing}
                rows={5}
                placeholder="Tell us about your company, culture, and what makes it unique..."
                className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-800 text-gray-900 dark:text-white disabled:bg-gray-100 dark:disabled:bg-gray-700 disabled:cursor-not-allowed resize-none"
              ></textarea>
            </div>
          </CardContent>
        </Card>

        {/* Social Media Links */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-600" />
              Social Media Links
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              <Input
                label="LinkedIn"
                name="linkedin"
                type="url"
                value={formData.linkedin}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="https://linkedin.com/company/yourcompany"
                icon={<Linkedin className="w-4 h-4" />}
              />
              
              <Input
                label="Twitter"
                name="twitter"
                type="url"
                value={formData.twitter}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="https://twitter.com/yourcompany"
                icon={<Twitter className="w-4 h-4" />}
              />
              
              <Input
                label="Facebook"
                name="facebook"
                type="url"
                value={formData.facebook}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="https://facebook.com/yourcompany"
                icon={<Facebook className="w-4 h-4" />}
              />
              
              <Input
                label="Instagram"
                name="instagram"
                type="url"
                value={formData.instagram}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="https://instagram.com/yourcompany"
                icon={<Instagram className="w-4 h-4" />}
              />
              
              <Input
                label="YouTube"
                name="youtube"
                type="url"
                value={formData.youtube}
                onChange={handleInputChange}
                disabled={!editing}
                placeholder="https://youtube.com/@yourcompany"
                icon={<Youtube className="w-4 h-4" />}
              />
            </div>

            {/* Display Social Media Icons when not editing */}
            {!editing && (profile?.socialMedia?.linkedin || profile?.socialMedia?.twitter || 
                         profile?.socialMedia?.facebook || profile?.socialMedia?.instagram || 
                         profile?.socialMedia?.youtube) && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Connect with us:
                </p>
                <div className="flex gap-3">
                  {profile?.socialMedia?.linkedin && (
                    <a
                      href={profile.socialMedia.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  )}
                  {profile?.socialMedia?.twitter && (
                    <a
                      href={profile.socialMedia.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-sky-100 dark:bg-sky-900/30 text-sky-600 dark:text-sky-400 rounded-lg hover:bg-sky-200 dark:hover:bg-sky-900/50 transition-colors"
                      aria-label="Twitter"
                    >
                      <Twitter className="w-5 h-5" />
                    </a>
                  )}
                  {profile?.socialMedia?.facebook && (
                    <a
                      href={profile.socialMedia.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-lg hover:bg-blue-200 dark:hover:bg-blue-900/50 transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook className="w-5 h-5" />
                    </a>
                  )}
                  {profile?.socialMedia?.instagram && (
                    <a
                      href={profile.socialMedia.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400 rounded-lg hover:bg-pink-200 dark:hover:bg-pink-900/50 transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                  )}
                  {profile?.socialMedia?.youtube && (
                    <a
                      href={profile.socialMedia.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                      aria-label="YouTube"
                    >
                      <Youtube className="w-5 h-5" />
                    </a>
                  )}
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Account Information */}
        <Card>
          <CardContent className="p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Account Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Member Since</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {profile?.createdAt ? new Date(profile.createdAt).toLocaleDateString('en-US', {
                    month: 'long',
                    day: 'numeric',
                    year: 'numeric'
                  }) : 'N/A'}
                </p>
              </div>
              
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">Account Type</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  Employer
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </EmployerDashboardLayout>
  );
};

export default EmployerProfile;
