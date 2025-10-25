import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CustomerInquiries = ({ inquiries, onReplyToInquiry, onMarkResolved }) => {
  const [selectedInquiry, setSelectedInquiry] = useState(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInquiries = inquiries?.filter(inquiry => {
    const matchesSearch = inquiry?.subject?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                         inquiry?.customerName?.toLowerCase()?.includes(searchTerm?.toLowerCase());
    const matchesFilter = filterStatus === 'all' || inquiry?.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (status) => {
    const colors = {
      open: 'bg-error/10 text-error',
      'in-progress': 'bg-warning/10 text-warning',
      resolved: 'bg-success/10 text-success'
    };
    return colors?.[status] || 'bg-muted/10 text-muted-foreground';
  };

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-error',
      medium: 'text-warning',
      low: 'text-success'
    };
    return colors?.[priority] || 'text-muted-foreground';
  };

  const formatTimeAgo = (date) => {
    const now = new Date();
    const inquiryDate = new Date(date);
    const diffInHours = Math.floor((now - inquiryDate) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  const InquiryCard = ({ inquiry }) => (
    <div 
      className={`card-cinema cursor-pointer transition-cinema hover:cinema-shadow-lg ${
        selectedInquiry?.id === inquiry?.id ? 'ring-2 ring-accent' : ''
      }`}
      onClick={() => setSelectedInquiry(inquiry)}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <h4 className="font-semibold text-foreground">{inquiry?.subject}</h4>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(inquiry?.status)}`}>
              {inquiry?.status?.replace('-', ' ')?.toUpperCase()}
            </span>
          </div>
          <p className="text-sm text-muted-foreground mb-2">{inquiry?.customerName} • {inquiry?.customerEmail}</p>
          <p className="text-sm text-foreground line-clamp-2">{inquiry?.message}</p>
        </div>
        <div className="flex flex-col items-end space-y-2 ml-4">
          <span className={`text-xs font-medium ${getPriorityColor(inquiry?.priority)}`}>
            {inquiry?.priority?.toUpperCase()}
          </span>
          <span className="text-xs text-muted-foreground">
            {formatTimeAgo(inquiry?.createdAt)}
          </span>
        </div>
      </div>
      
      <div className="flex items-center justify-between pt-3 border-t border-border">
        <div className="flex items-center space-x-4">
          <span className="text-xs text-muted-foreground">
            <Icon name="MessageCircle" size={14} className="inline mr-1" />
            {inquiry?.replies} replies
          </span>
          <span className="text-xs text-muted-foreground">
            <Icon name="Tag" size={14} className="inline mr-1" />
            {inquiry?.category}
          </span>
        </div>
        <div className="flex items-center space-x-2">
          <Button
            variant="ghost"
            size="sm"
            iconName="MessageSquare"
            onClick={(e) => {
              e?.stopPropagation();
              onReplyToInquiry(inquiry);
            }}
          />
          {inquiry?.status !== 'resolved' && (
            <Button
              variant="ghost"
              size="sm"
              iconName="Check"
              onClick={(e) => {
                e?.stopPropagation();
                onMarkResolved(inquiry);
              }}
            />
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="card-cinema">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-foreground">Customer Inquiries</h3>
          <div className="flex items-center space-x-2">
            <Button variant="outline" size="sm" iconName="Download">
              Export
            </Button>
            <Button variant="outline" size="sm" iconName="RefreshCw">
              Refresh
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <Input
            type="search"
            placeholder="Search inquiries..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e?.target?.value)}
            className="flex-1"
          />
          <div className="flex space-x-2">
            {['all', 'open', 'in-progress', 'resolved']?.map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterStatus(status)}
                className={filterStatus === status ? 'bg-accent text-accent-foreground' : ''}
              >
                {status?.replace('-', ' ')?.toUpperCase()}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          {filteredInquiries?.map((inquiry) => (
            <InquiryCard key={inquiry?.id} inquiry={inquiry} />
          ))}
        </div>

        {filteredInquiries?.length === 0 && (
          <div className="text-center py-12">
            <Icon name="MessageCircle" size={48} className="mx-auto text-muted-foreground mb-4" />
            <p className="text-muted-foreground">No inquiries found matching your criteria.</p>
          </div>
        )}
      </div>
      {/* Inquiry Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="MessageCircle" size={32} className="mx-auto text-accent mb-2" />
            <p className="text-2xl font-bold text-foreground">{inquiries?.length}</p>
            <p className="text-sm text-muted-foreground">Total Inquiries</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="AlertCircle" size={32} className="mx-auto text-error mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {inquiries?.filter(i => i?.status === 'open')?.length}
            </p>
            <p className="text-sm text-muted-foreground">Open</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="Clock" size={32} className="mx-auto text-warning mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {inquiries?.filter(i => i?.status === 'in-progress')?.length}
            </p>
            <p className="text-sm text-muted-foreground">In Progress</p>
          </div>
        </div>
        <div className="card-cinema text-center">
          <div className="p-4">
            <Icon name="CheckCircle" size={32} className="mx-auto text-success mb-2" />
            <p className="text-2xl font-bold text-foreground">
              {inquiries?.filter(i => i?.status === 'resolved')?.length}
            </p>
            <p className="text-sm text-muted-foreground">Resolved</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerInquiries;