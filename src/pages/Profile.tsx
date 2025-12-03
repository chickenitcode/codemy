import { useState } from 'react';
import { User, Mail, Phone, Briefcase, Github, Linkedin, Lock, Shield, Camera } from 'lucide-react';
import { Card } from '../components/Card';
import { Input } from '../components/Input';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { useAuth } from '../contexts/AuthContext';
import { certificates } from '../mock-data';

export function Profile() {
  const { user, updateUser } = useAuth();
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    displayName: user?.displayName || '',
    phoneNumber: user?.phoneNumber || '',
    currentPosition: user?.currentPosition || '',
    githubUrl: user?.githubUrl || '',
    linkedinUrl: user?.linkedinUrl || '',
    dateOfBirth: user?.dateOfBirth || '',
  });

  const userCertificates = certificates.filter((c) => c.userId === user?.id);

  const handleSave = () => {
    updateUser(formData);
    setEditMode(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Profile Settings</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
                {!editMode ? (
                  <Button variant="ghost" onClick={() => setEditMode(true)}>
                    Edit
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button variant="ghost" onClick={() => setEditMode(false)}>
                      Cancel
                    </Button>
                    <Button variant="primary" onClick={handleSave}>
                      Save Changes
                    </Button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <Input
                  label="Full Name"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  disabled={!editMode}
                  helperText="This name will appear on your certificates"
                />
                <Input
                  label="Display Name"
                  name="displayName"
                  value={formData.displayName}
                  onChange={handleChange}
                  disabled={!editMode}
                />
                <Input
                  label="Email"
                  type="email"
                  value={user?.email}
                  disabled
                  helperText="Contact support to change your email"
                />
                <Input
                  label="Phone Number"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleChange}
                  disabled={!editMode}
                />
                <Input
                  label="Date of Birth"
                  name="dateOfBirth"
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={handleChange}
                  disabled={!editMode}
                />
                <Input
                  label="Current Position"
                  name="currentPosition"
                  value={formData.currentPosition}
                  onChange={handleChange}
                  disabled={!editMode}
                />
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Social Links</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Github size={20} className="text-gray-600" />
                  <Input
                    placeholder="https://github.com/username"
                    name="githubUrl"
                    value={formData.githubUrl}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>
                <div className="flex items-center gap-3">
                  <Linkedin size={20} className="text-gray-600" />
                  <Input
                    placeholder="https://linkedin.com/in/username"
                    name="linkedinUrl"
                    value={formData.linkedinUrl}
                    onChange={handleChange}
                    disabled={!editMode}
                  />
                </div>
              </div>
            </Card>

            <Card>
              <h2 className="text-xl font-bold text-gray-900 mb-4">Security</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Change Password
                  </label>
                  <div className="space-y-3">
                    <Input type="password" placeholder="Current password" />
                    <Input type="password" placeholder="New password" />
                    <Input type="password" placeholder="Confirm new password" />
                  </div>
                  <Button variant="primary" size="sm" className="mt-3">
                    Update Password
                  </Button>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-gray-900">Two-Factor Authentication</p>
                      <p className="text-sm text-gray-600">Add an extra layer of security</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input type="checkbox" className="sr-only peer" checked={user?.twoFactorEnabled} />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <div className="text-center">
                <div className="relative inline-block mb-4">
                  <img
                    src={user?.avatar}
                    alt={user?.displayName}
                    className="w-32 h-32 rounded-full object-cover mx-auto"
                  />
                  <button className="absolute bottom-0 right-0 w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white hover:bg-blue-700">
                    <Camera size={20} />
                  </button>
                </div>
                <h3 className="font-bold text-gray-900 text-lg">{user?.displayName}</h3>
                <p className="text-gray-600 text-sm">{user?.email}</p>
                <Badge variant="info" className="mt-2">
                  {user?.role}
                </Badge>
              </div>
            </Card>

            <Card>
              <h3 className="font-bold text-gray-900 mb-4">Certificates</h3>
              {userCertificates.length > 0 ? (
                <div className="space-y-3">
                  {userCertificates.map((cert) => (
                    <div key={cert.id} className="p-3 bg-gray-50 rounded-lg">
                      <p className="font-medium text-sm text-gray-900 mb-1">{cert.courseName}</p>
                      <p className="text-xs text-gray-600 mb-2">
                        Issued {new Date(cert.issuedAt).toLocaleDateString('vi-VN')}
                      </p>
                      <Button variant="ghost" size="sm" fullWidth>
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500">
                  <Shield size={32} className="mx-auto mb-2 text-gray-400" />
                  <p className="text-sm">No certificates yet</p>
                </div>
              )}
            </Card>

            <Card>
              <h3 className="font-bold text-gray-900 mb-4">Portfolio</h3>
              <div className="space-y-2">
                {user?.githubUrl && (
                  <a
                    href={user.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                  >
                    <Github size={16} />
                    GitHub Profile
                  </a>
                )}
                {user?.linkedinUrl && (
                  <a
                    href={user.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700"
                  >
                    <Linkedin size={16} />
                    LinkedIn Profile
                  </a>
                )}
                {!user?.githubUrl && !user?.linkedinUrl && (
                  <p className="text-sm text-gray-500">No links added yet</p>
                )}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
