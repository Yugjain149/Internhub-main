import React, { useState, useEffect, useRef } from 'react';
import CandidateDashboardLayout from './CandidateDashboardLayout';
import { 
  getCandidateProfile, 
  updateCandidateProfile, 
  uploadProfileImage, 
  deleteProfileImage,
  type Education,
  type Experience,
  type Project,
  type Certification,
  type Language
} from '../../services/candidate';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import Badge from '../../components/ui/Badge';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  GraduationCap,
  Award,
  Plus,
  X,
  Save,
  Edit,
  Camera,
  Globe,
  Linkedin,
  Github,
  Languages,
  FileText,
  Sparkles,
  Calendar,
  Building,
  Link as LinkIcon,
  CheckCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProfilePage: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [newSkill, setNewSkill] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [profileImageUrl, setProfileImageUrl] = useState<string>('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    title: '',
    about: '',
    linkedin: '',
    github: '',
    website: '',
    education: [] as Education[],
    experience: [] as Experience[],
    projects: [] as Project[],
    certifications: [] as Certification[],
    languages: [] as Language[],
  });

  const showToastNotification = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  // Fetch profile data function
  const fetchProfile = async () => {
    try {
      setLoading(true);
      const userData = await getCandidateProfile();
      
      console.log('Fetched profile data:', userData); // Debug log
      
      if (userData) {
        setProfile({
          name: userData.name || '',
          email: userData.email || '',
          phone: userData.profileData?.phone || '',
          location: userData.profileData?.location || '',
          title: userData.profileData?.title || 'Job Seeker',
          about: userData.summary || userData.profileData?.bio || '',
          linkedin: userData.socialLinks?.linkedin || '',
          github: userData.socialLinks?.github || '',
          website: userData.socialLinks?.portfolio || '',
          education: userData.education || [],
          experience: userData.experience || [],
          projects: userData.projects || [],
          certifications: userData.certifications || [],
          languages: userData.languages || [],
        });
        
        setSkills(userData.skills || []);
        
        // Set profile image
        if (userData.profileImage) {
          const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
          const baseUrl = API_BASE.replace('/api', '');
          const imageUrl = `${baseUrl}${userData.profileImage}`;
          console.log('Setting profile image URL:', imageUrl); // Debug log
          setProfileImageUrl(imageUrl);
        } else {
          console.log('No profile image found'); // Debug log
          setProfileImageUrl('');
        }
      }
    } catch (error) {
      console.error('Error fetching profile:', error);
      showToastNotification('Failed to load profile data');
    } finally {
      setLoading(false);
    }
  };

  // Fetch profile data on mount
  useEffect(() => {
    fetchProfile();
  }, []);

  const handleAddSkill = () => {
    if (newSkill.trim() && !skills.includes(newSkill.trim())) {
      setSkills([...skills, newSkill.trim()]);
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setSkills(skills.filter((skill) => skill !== skillToRemove));
  };

  const handleSave = async () => {
    try {
      setSaving(true);
      const updateData = {
        name: profile.name,
        skills,
        summary: profile.about,
        profileData: {
          phone: profile.phone,
          location: profile.location,
          title: profile.title,
        },
        socialLinks: {
          linkedin: profile.linkedin,
          github: profile.github,
          portfolio: profile.website,
        },
        experience: profile.experience,
        education: profile.education,
        projects: profile.projects,
        certifications: profile.certifications,
        languages: profile.languages,
      };
      
      await updateCandidateProfile(updateData);
      setIsEditing(false);
      showToastNotification('✅ Profile updated successfully!');
      
      // Refetch profile data to ensure consistency
      await fetchProfile();
    } catch (error) {
      console.error('Error saving profile:', error);
      showToastNotification('❌ Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      showToastNotification('❌ Please select an image file');
      return;
    }

    // Validate file size (5MB)
    if (file.size > 5 * 1024 * 1024) {
      showToastNotification('❌ Image size should be less than 5MB');
      return;
    }

    try {
      setUploadingImage(true);
      const response = await uploadProfileImage(file);
      
      console.log('Upload response:', response); // Debug log
      
      if (response.success && response.data?.profileImage) {
        const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';
        const baseUrl = API_BASE.replace('/api', '');
        const imageUrl = `${baseUrl}${response.data.profileImage}?t=${Date.now()}`;
        console.log('Image uploaded, URL:', imageUrl); // Debug log
        setProfileImageUrl(imageUrl);
        showToastNotification('✅ Profile image uploaded successfully!');
        
        // Refetch profile to sync with backend
        await fetchProfile();
      }
    } catch (error) {
      console.error('Error uploading image:', error);
      showToastNotification('❌ Failed to upload image');
    } finally {
      setUploadingImage(false);
      // Reset file input
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleDeleteImage = async () => {
    try {
      setUploadingImage(true);
      await deleteProfileImage();
      setProfileImageUrl('');
      showToastNotification('✅ Profile image removed successfully!');
    } catch (error) {
      console.error('Error deleting image:', error);
      showToastNotification('❌ Failed to delete image');
    } finally {
      setUploadingImage(false);
    }
  };

  const addEducation = () => {
    setProfile({
      ...profile,
      education: [
        ...profile.education,
        {
          degree: '',
          institution: '',
          field: '',
          startYear: '',
          endYear: '',
          grade: '',
          current: false,
        },
      ],
    });
  };

  const removeEducation = (index: number) => {
    setProfile({
      ...profile,
      education: profile.education.filter((_, i) => i !== index),
    });
  };

  const updateEducation = (index: number, field: keyof Education, value: any) => {
    const updated = [...profile.education];
    updated[index] = { ...updated[index], [field]: value };
    setProfile({ ...profile, education: updated });
  };

  const addExperience = () => {
    setProfile({
      ...profile,
      experience: [
        ...profile.experience,
        {
          position: '',
          company: '',
          location: '',
          startDate: '',
          endDate: '',
          current: false,
          description: '',
        },
      ],
    });
  };

  const removeExperience = (index: number) => {
    setProfile({
      ...profile,
      experience: profile.experience.filter((_, i) => i !== index),
    });
  };

  const updateExperience = (index: number, field: keyof Experience, value: any) => {
    const updated = [...profile.experience];
    updated[index] = { ...updated[index], [field]: value };
    setProfile({ ...profile, experience: updated });
  };

  const addProject = () => {
    setProfile({
      ...profile,
      projects: [
        ...profile.projects,
        {
          name: '',
          description: '',
          technologies: [],
          link: '',
          startDate: '',
          endDate: '',
          current: false,
        },
      ],
    });
  };

  const removeProject = (index: number) => {
    setProfile({
      ...profile,
      projects: profile.projects.filter((_, i) => i !== index),
    });
  };

  const updateProject = (index: number, field: keyof Project, value: any) => {
    const updated = [...profile.projects];
    updated[index] = { ...updated[index], [field]: value };
    setProfile({ ...profile, projects: updated });
  };

  const addCertification = () => {
    setProfile({
      ...profile,
      certifications: [
        ...profile.certifications,
        {
          name: '',
          issuer: '',
          issueDate: '',
          expiryDate: '',
          credentialId: '',
          credentialUrl: '',
        },
      ],
    });
  };

  const removeCertification = (index: number) => {
    setProfile({
      ...profile,
      certifications: profile.certifications.filter((_, i) => i !== index),
    });
  };

  const updateCertification = (index: number, field: keyof Certification, value: any) => {
    const updated = [...profile.certifications];
    updated[index] = { ...updated[index], [field]: value };
    setProfile({ ...profile, certifications: updated });
  };

  const addLanguage = () => {
    setProfile({
      ...profile,
      languages: [
        ...profile.languages,
        {
          name: '',
          proficiency: 'Intermediate',
        },
      ],
    });
  };

  const removeLanguage = (index: number) => {
    setProfile({
      ...profile,
      languages: profile.languages.filter((_, i) => i !== index),
    });
  };

  const updateLanguage = (index: number, field: keyof Language, value: any) => {
    const updated = [...profile.languages];
    updated[index] = { ...updated[index], [field]: value };
    setProfile({ ...profile, languages: updated });
  };

  if (loading) {
    return (
      <CandidateDashboardLayout>
        <div className="flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-[#3BF995] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-[#A8B3CF]">Loading profile...</p>
          </div>
        </div>
      </CandidateDashboardLayout>
    );
  }

  return (
    <CandidateDashboardLayout>
      <div className="min-h-screen bg-[#010F2A] px-4 py-6 md:px-6 lg:px-8 xl:px-12">
        {/* Toast Notification */}
        <AnimatePresence>
        {showToast && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -50, x: '-50%' }}
            className="fixed top-6 left-1/2 z-50 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
          >
            <CheckCircle className="w-5 h-5" />
            <span className="font-medium">{toastMessage}</span>
          </motion.div>
        )}
        </AnimatePresence>

        <div className="w-full space-y-6 pb-8">
        {/* Header with gradient */}
        <div className="relative overflow-hidden bg-gradient-to-r from-[#0A1A3B] to-[#06142E] border border-[#0E1F44] rounded-2xl p-8">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              {/* Profile Picture */}
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                  aria-label="Upload profile image"
                />
                <div className="w-24 h-24 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white/30 overflow-hidden">
                  {profileImageUrl ? (
                    <img 
                      src={profileImageUrl} 
                      alt={profile.name} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{profile.name.charAt(0) || '?'}</span>
                  )}
                </div>
                {isEditing && (
                  <div className="absolute bottom-0 right-0 flex gap-1">
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      disabled={uploadingImage}
                      className="p-2 bg-white rounded-full transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                      aria-label="Upload profile picture"
                      title="Upload profile picture"
                    >
                      <Camera className="w-4 h-4 text-blue-600" />
                    </button>
                    {profileImageUrl && (
                      <button 
                        onClick={handleDeleteImage}
                        disabled={uploadingImage}
                        className="p-2 bg-red-500 rounded-full transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
                        aria-label="Delete profile picture"
                        title="Delete profile picture"
                      >
                        <X className="w-4 h-4 text-white" />
                      </button>
                    )}
                  </div>
                )}
                {uploadingImage && (
                  <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center">
                    <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                  </div>
                )}
              </div>
              
              <div className="text-white">
                <h1 className="text-3xl font-bold">{profile.name || 'Your Name'}</h1>
                <p className="text-blue-100 text-lg mt-1">{profile.title || 'Job Seeker'}</p>
                <div className="flex items-center gap-4 mt-2 text-sm text-blue-100">
                  {profile.location && (
                    <span className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {profile.location}
                    </span>
                  )}
                  {profile.email && (
                    <span className="flex items-center gap-1">
                      <Mail className="w-4 h-4" />
                      {profile.email}
                    </span>
                  )}
                </div>
              </div>
            </div>
            
            <Button
              variant={isEditing ? 'success' : 'outline'}
              icon={isEditing ? <Save className="w-4 h-4" /> : <Edit className="w-4 h-4" />}
              onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
              className={isEditing ? 'bg-white text-blue-700 hover:bg-gray-50 border-0' : 'bg-white/20 backdrop-blur-sm text-white border-white/30 hover:bg-white/30'}
              disabled={saving}
            >
              {saving ? 'Saving...' : isEditing ? 'Save Changes' : 'Edit Profile'}
            </Button>
          </div>
        </div>

        {/* Basic Info Card */}
        <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
          <CardHeader className="border-b border-[#0E1F44]">
            <CardTitle className="flex items-center gap-2 text-white">
              <User className="w-5 h-5 text-[#3BF995]" />
              Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {isEditing ? (
                <>
                  <Input
                    label="Full Name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    icon={<User className="w-4 h-4" />}
                  />
                  <Input
                    label="Professional Title"
                    value={profile.title}
                    onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                    icon={<Briefcase className="w-4 h-4" />}
                  />
                  <Input
                    label="Phone"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    icon={<Phone className="w-4 h-4" />}
                  />
                  <Input
                    label="Location"
                    value={profile.location}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                    icon={<MapPin className="w-4 h-4" />}
                  />
                  <Input
                    label="LinkedIn"
                    value={profile.linkedin}
                    onChange={(e) => setProfile({ ...profile, linkedin: e.target.value })}
                    icon={<Linkedin className="w-4 h-4" />}
                  />
                  <Input
                    label="GitHub"
                    value={profile.github}
                    onChange={(e) => setProfile({ ...profile, github: e.target.value })}
                    icon={<Github className="w-4 h-4" />}
                  />
                  <div className="md:col-span-2">
                    <Input
                      label="Website/Portfolio"
                      value={profile.website}
                      onChange={(e) => setProfile({ ...profile, website: e.target.value })}
                      icon={<Globe className="w-4 h-4" />}
                    />
                  </div>
                </>
              ) : (
                <>
                  {profile.phone && (
                    <div className="flex items-center gap-3 p-3 bg-[#0E1F44]/50 border border-[#0E1F44] rounded-lg">
                      <Phone className="w-5 h-5 text-[#3BF995]" />
                      <div>
                        <p className="text-xs text-[#A8B3CF]">Phone</p>
                        <p className="text-white font-medium">{profile.phone}</p>
                      </div>
                    </div>
                  )}
                  {profile.linkedin && (
                    <div className="flex items-center gap-3 p-3 bg-[#0E1F44]/50 border border-[#0E1F44] rounded-lg">
                      <Linkedin className="w-5 h-5 text-[#3BF995]" />
                      <div>
                        <p className="text-xs text-[#A8B3CF]">LinkedIn</p>
                        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="text-[#3BF995] hover:text-white hover:underline font-medium">
                          View Profile
                        </a>
                      </div>
                    </div>
                  )}
                  {profile.github && (
                    <div className="flex items-center gap-3 p-3 bg-[#0E1F44]/50 border border-[#0E1F44] rounded-lg">
                      <Github className="w-5 h-5 text-[#3BF995]" />
                      <div>
                        <p className="text-xs text-[#A8B3CF]">GitHub</p>
                        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="text-[#3BF995] hover:text-white hover:underline font-medium">
                          View Profile
                        </a>
                      </div>
                    </div>
                  )}
                  {profile.website && (
                    <div className="flex items-center gap-3 p-3 bg-[#0E1F44]/50 border border-[#0E1F44] rounded-lg">
                      <Globe className="w-5 h-5 text-[#3BF995]" />
                      <div>
                        <p className="text-xs text-[#A8B3CF]">Website</p>
                        <a href={profile.website} target="_blank" rel="noopener noreferrer" className="text-[#3BF995] hover:text-white hover:underline font-medium">
                          Visit Website
                        </a>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </CardContent>
        </Card>

        {/* About Section */}
        <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
          <CardHeader className="border-b border-[#0E1F44]">
            <CardTitle className="flex items-center gap-2 text-white">
              <FileText className="w-5 h-5 text-[#3BF995]" />
              Professional Summary
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isEditing ? (
              <textarea
                className="w-full px-4 py-3 border border-[#0E1F44] rounded-lg focus:ring-2 focus:ring-[#3BF995] focus:border-[#3BF995] bg-[#0A1A3B] text-white min-h-[150px] outline-none placeholder-[#A8B3CF]"
                value={profile.about}
                onChange={(e) => setProfile({ ...profile, about: e.target.value })}
                placeholder="Write a compelling summary about yourself, your skills, and career goals..."
              />
            ) : (
              <p className="text-[#A8B3CF] leading-relaxed">
                {profile.about || 'No professional summary added yet. Click Edit Profile to add one.'}
              </p>
            )}
          </CardContent>
        </Card>

        {/* Skills Section */}
        <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Award className="w-5 h-5 text-[#3BF995]" />
              Skills & Technologies
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap gap-2">
              {skills.length > 0 ? (
                skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="primary"
                    className="text-sm px-4 py-2 bg-gradient-to-r from-[#3BF995] to-[#2DD4BF] text-[#010F2A] border-0 font-medium"
                  >
                    {skill}
                    {isEditing && (
                      <button
                        onClick={() => handleRemoveSkill(skill)}
                        className="ml-2 hover:text-red-600"
                        aria-label={`Remove ${skill}`}
                        title={`Remove ${skill}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </Badge>
                ))
              ) : (
                <p className="text-[#A8B3CF]">No skills added yet.</p>
              )}
            </div>

            {isEditing && (
              <div className="flex gap-2">
                <Input
                  placeholder="Add new skill (e.g., React, Python, AWS)..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                />
                <Button
                  variant="primary"
                  icon={<Plus className="w-4 h-4" />}
                  onClick={handleAddSkill}
                  className="bg-[#3BF995] hover:bg-[#2DD4BF] text-[#010F2A] font-medium"
                >
                  Add
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Experience Section */}
        <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-white">
              <Briefcase className="w-5 h-5 text-[#3BF995]" />
              Work Experience
            </CardTitle>
            {isEditing && (
              <Button
                variant="outline"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={addExperience}
                className="border-[#3BF995] text-[#3BF995] hover:bg-[#3BF995] hover:text-[#010F2A]"
              >
                Add Experience
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.experience.length === 0 ? (
              <div className="text-center py-8 text-[#A8B3CF]">
                <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No work experience added yet.</p>
              </div>
            ) : (
              profile.experience.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-l-4 border-[#3BF995] pl-6 py-4 bg-[#0E1F44]/30 border border-[#0E1F44] rounded-r-lg relative"
                >
                  {isEditing && (
                    <button
                      onClick={() => removeExperience(index)}
                      className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                      aria-label="Remove experience"
                      title="Remove this experience"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                  {isEditing ? (
                    <div className="space-y-3 pr-12">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <Input
                          label="Position/Job Title"
                          value={exp.position}
                          onChange={(e) => updateExperience(index, 'position', e.target.value)}
                          placeholder="e.g., Software Engineer"
                        />
                        <Input
                          label="Company Name"
                          value={exp.company}
                          onChange={(e) => updateExperience(index, 'company', e.target.value)}
                          placeholder="e.g., Tech Corp"
                        />
                        <Input
                          label="Location"
                          value={exp.location || ''}
                          onChange={(e) => updateExperience(index, 'location', e.target.value)}
                          placeholder="e.g., Mumbai, India"
                        />
                        <Input
                          label="Start Date"
                          type="month"
                          value={exp.startDate}
                          onChange={(e) => updateExperience(index, 'startDate', e.target.value)}
                        />
                        {!exp.current && (
                          <Input
                            label="End Date"
                            type="month"
                            value={exp.endDate || ''}
                            onChange={(e) => updateExperience(index, 'endDate', e.target.value)}
                          />
                        )}
                      </div>
                      <label className="flex items-center gap-2 text-sm text-white">
                        <input
                          type="checkbox"
                          checked={exp.current || false}
                          onChange={(e) => updateExperience(index, 'current', e.target.checked)}
                          className="rounded accent-[#3BF995]"
                        />
                        Currently working here
                      </label>
                      <textarea
                        className="w-full px-3 py-2 border border-[#0E1F44] rounded-lg focus:ring-2 focus:ring-[#3BF995] bg-[#0A1A3B] text-white placeholder-[#A8B3CF]"
                        value={exp.description || ''}
                        onChange={(e) => updateExperience(index, 'description', e.target.value)}
                        placeholder="Describe your role, responsibilities, and achievements..."
                        rows={3}
                      />
                    </div>
                  ) : (
                    <>
                      <h3 className="font-semibold text-lg text-white">
                        {exp.position}
                      </h3>
                      <p className="text-[#3BF995] font-medium flex items-center gap-2">
                        <Building className="w-4 h-4" />
                        {exp.company}
                      </p>
                      <p className="text-sm text-[#A8B3CF] flex items-center gap-2 mt-1">
                        <Calendar className="w-4 h-4" />
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate || 'Present'}
                      </p>
                      {exp.location && (
                        <p className="text-sm text-[#A8B3CF] flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </p>
                      )}
                      {exp.description && (
                        <p className="text-[#A8B3CF] mt-3 leading-relaxed">
                          {exp.description}
                        </p>
                      )}
                    </>
                  )}
                </motion.div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Education Section */}
        <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-white">
              <GraduationCap className="w-5 h-5 text-[#3BF995]" />
              Education
            </CardTitle>
            {isEditing && (
              <Button
                variant="outline"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={addEducation}
                className="border-[#3BF995] text-[#3BF995] hover:bg-[#3BF995] hover:text-[#010F2A]"
              >
                Add Education
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.education.length === 0 ? (
              <div className="text-center py-8 text-[#A8B3CF]">
                <GraduationCap className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No education added yet.</p>
              </div>
            ) : (
              profile.education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border-l-4 border-[#3BF995] pl-6 py-4 bg-[#0E1F44]/30 border border-[#0E1F44] rounded-r-lg relative"
                >
                  {isEditing && (
                    <button
                      onClick={() => removeEducation(index)}
                      className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                      aria-label="Remove education"
                      title="Remove this education"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                  {isEditing ? (
                    <div className="space-y-3 pr-12">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        <Input
                          label="Degree/Certification"
                          value={edu.degree}
                          onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                          placeholder="e.g., Bachelor of Technology"
                        />
                        <Input
                          label="Institution Name"
                          value={edu.institution}
                          onChange={(e) => updateEducation(index, 'institution', e.target.value)}
                          placeholder="e.g., IIT Mumbai"
                        />
                        <Input
                          label="Field of Study"
                          value={edu.field || ''}
                          onChange={(e) => updateEducation(index, 'field', e.target.value)}
                          placeholder="e.g., Computer Science"
                        />
                        <Input
                          label="Grade/CGPA"
                          value={edu.grade || ''}
                          onChange={(e) => updateEducation(index, 'grade', e.target.value)}
                          placeholder="e.g., 8.5 CGPA"
                        />
                        <Input
                          label="Start Year"
                          value={edu.startYear}
                          onChange={(e) => updateEducation(index, 'startYear', e.target.value)}
                          placeholder="e.g., 2018"
                        />
                        <Input
                          label="End Year"
                          value={edu.endYear}
                          onChange={(e) => updateEducation(index, 'endYear', e.target.value)}
                          placeholder="e.g., 2022"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <h3 className="font-semibold text-lg text-white">
                        {edu.degree}
                      </h3>
                      <p className="text-[#3BF995] font-medium">
                        {edu.institution}
                      </p>
                      {edu.field && (
                        <p className="text-sm text-[#A8B3CF]">
                          {edu.field}
                        </p>
                      )}
                      <p className="text-sm text-[#A8B3CF]">
                        {edu.startYear} - {edu.endYear}
                      </p>
                      {edu.grade && (
                        <p className="text-[#A8B3CF] mt-2">
                          Grade: <span className="font-medium text-white">{edu.grade}</span>
                        </p>
                      )}
                    </>
                  )}
                </motion.div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Projects Section */}
        <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2 text-white">
              <Sparkles className="w-5 h-5 text-[#3BF995]" />
              Projects
            </CardTitle>
            {isEditing && (
              <Button
                variant="outline"
                size="sm"
                icon={<Plus className="w-4 h-4" />}
                onClick={addProject}
                className="border-[#3BF995] text-[#3BF995] hover:bg-[#3BF995] hover:text-[#010F2A]"
              >
                Add Project
              </Button>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {profile.projects.length === 0 ? (
              <div className="text-center py-8 text-[#A8B3CF]">
                <Sparkles className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No projects added yet.</p>
              </div>
            ) : (
              profile.projects.map((proj, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-[#0E1F44] p-4 rounded-lg bg-gradient-to-br from-[#0A1A3B] to-[#0E1F44] relative"
                >
                  {isEditing && (
                    <button
                      onClick={() => removeProject(index)}
                      className="absolute top-4 right-4 text-red-500 hover:text-red-700"
                      aria-label="Remove project"
                      title="Remove this project"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  )}
                  {isEditing ? (
                    <div className="space-y-3 pr-12">
                      <Input
                        label="Project Name"
                        value={proj.name}
                        onChange={(e) => updateProject(index, 'name', e.target.value)}
                        placeholder="e.g., E-commerce Platform"
                      />
                      <textarea
                        className="w-full px-3 py-2 border border-[#0E1F44] rounded-lg focus:ring-2 focus:ring-[#3BF995] bg-[#0A1A3B] text-white placeholder-[#A8B3CF]"
                        value={proj.description || ''}
                        onChange={(e) => updateProject(index, 'description', e.target.value)}
                        placeholder="Describe your project..."
                        rows={2}
                      />
                      <Input
                        label="Technologies Used (comma-separated)"
                        value={proj.technologies?.join(', ') || ''}
                        onChange={(e) => updateProject(index, 'technologies', e.target.value.split(',').map(t => t.trim()))}
                        placeholder="e.g., React, Node.js, MongoDB"
                      />
                      <Input
                        label="Project Link"
                        value={proj.link || ''}
                        onChange={(e) => updateProject(index, 'link', e.target.value)}
                        placeholder="https://..."
                        icon={<LinkIcon className="w-4 h-4" />}
                      />
                    </div>
                  ) : (
                    <>
                      <h3 className="font-semibold text-lg text-white flex items-center gap-2">
                        {proj.name}
                        {proj.link && (
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#3BF995] hover:text-white"
                            aria-label={`View ${proj.name} project`}
                            title="View project"
                          >
                            <LinkIcon className="w-4 h-4" />
                          </a>
                        )}
                      </h3>
                      {proj.description && (
                        <p className="text-[#A8B3CF] mt-2">
                          {proj.description}
                        </p>
                      )}
                      {proj.technologies && proj.technologies.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {proj.technologies.map((tech, i) => (
                            <Badge key={i} variant="secondary" className="text-xs">
                              {tech}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </motion.div>
              ))
            )}
          </CardContent>
        </Card>

        {/* Certifications & Languages Row */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full">
          {/* Certifications */}
          <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-white">
                <Award className="w-5 h-5 text-[#3BF995]" />
                Certifications
              </CardTitle>
              {isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Plus className="w-4 h-4" />}
                  onClick={addCertification}
                  className="border-[#3BF995] text-[#3BF995] hover:bg-[#3BF995] hover:text-[#010F2A]"
                >
                  Add
                </Button>
              )}
            </CardHeader>
            <CardContent className="space-y-3">
              {profile.certifications.length === 0 ? (
                <p className="text-[#A8B3CF] text-sm">No certifications added.</p>
              ) : (
                profile.certifications.map((cert, index) => (
                  <div key={index} className="relative p-3 bg-[#0E1F44]/50 border border-[#0E1F44] rounded-lg">
                    {isEditing && (
                      <button
                        onClick={() => removeCertification(index)}
                        className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                        aria-label="Remove certification"
                        title="Remove this certification"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    {isEditing ? (
                      <div className="space-y-2 pr-8">
                        <Input
                          label="Certification Name"
                          value={cert.name}
                          onChange={(e) => updateCertification(index, 'name', e.target.value)}
                          placeholder="e.g., AWS Certified Developer"
                        />
                        <Input
                          label="Issuer"
                          value={cert.issuer || ''}
                          onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                          placeholder="e.g., Amazon Web Services"
                        />
                        <Input
                          label="Issue Date"
                          type="month"
                          value={cert.issueDate || ''}
                          onChange={(e) => updateCertification(index, 'issueDate', e.target.value)}
                        />
                      </div>
                    ) : (
                      <>
                        <p className="font-medium text-white">{cert.name}</p>
                        {cert.issuer && (
                          <p className="text-sm text-[#A8B3CF]">{cert.issuer}</p>
                        )}
                        {cert.issueDate && (
                          <p className="text-xs text-[#A8B3CF]">{cert.issueDate}</p>
                        )}
                      </>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Languages */}
          <Card className="bg-gradient-to-br from-[#0A1A3B] via-[#0E1F44] to-[#0A1A3B] border border-[#0E1F44]">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-white">
                <Languages className="w-5 h-5 text-[#3BF995]" />
                Languages
              </CardTitle>
              {isEditing && (
                <Button
                  variant="outline"
                  size="sm"
                  icon={<Plus className="w-4 h-4" />}
                  onClick={addLanguage}
                  className="border-[#3BF995] text-[#3BF995] hover:bg-[#3BF995] hover:text-[#010F2A]"
                >
                  Add
                </Button>
              )}
            </CardHeader>
            <CardContent className="space-y-3">
              {profile.languages.length === 0 ? (
                <p className="text-[#A8B3CF] text-sm">No languages added.</p>
              ) : (
                profile.languages.map((lang, index) => (
                  <div key={index} className="relative p-3 bg-[#0E1F44]/50 border border-[#0E1F44] rounded-lg">
                    {isEditing && (
                      <button
                        onClick={() => removeLanguage(index)}
                        className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                        aria-label="Remove language"
                        title="Remove this language"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                    {isEditing ? (
                      <div className="space-y-2 pr-8">
                        <Input
                          label="Language"
                          value={lang.name}
                          onChange={(e) => updateLanguage(index, 'name', e.target.value)}
                          placeholder="e.g., English"
                        />
                        <label htmlFor={`proficiency-${index}`} className="block text-sm font-medium text-white">
                          Proficiency
                        </label>
                        <select
                          id={`proficiency-${index}`}
                          value={lang.proficiency}
                          onChange={(e) => updateLanguage(index, 'proficiency', e.target.value)}
                          className="w-full px-3 py-2 border border-[#0E1F44] rounded-lg focus:ring-2 focus:ring-[#3BF995] bg-[#0A1A3B] text-white"
                          aria-label="Language proficiency level"
                        >
                          <option value="Basic">Basic</option>
                          <option value="Intermediate">Intermediate</option>
                          <option value="Advanced">Advanced</option>
                          <option value="Fluent">Fluent</option>
                          <option value="Native">Native</option>
                        </select>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <p className="font-medium text-white">{lang.name}</p>
                        <Badge variant="secondary" className="text-xs bg-[#3BF995] text-[#010F2A] border-0">
                          {lang.proficiency}
                        </Badge>
                      </div>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
        </div>
      </div>
    </CandidateDashboardLayout>
  );
};

export default ProfilePage;
