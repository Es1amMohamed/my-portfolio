from rest_framework.throttling import AnonRateThrottle


class ReadWriteAnonThrottle(AnonRateThrottle):

    def __init__(self):
        
        self.rate = None
        self.num_requests = None
        self.duration = None

    def get_cache_key(self, request, view):
        
        if request.method in ("GET", "HEAD", "OPTIONS"):
            self.scope = "anon_read"
        else:
            self.scope = "anon_write"

        self.rate = self.get_rate()
        self.num_requests, self.duration = self.parse_rate(self.rate)
        return super().allow_request(request, view)


class ContactEmailThrottle(AnonRateThrottle):
    scope = "contact_email"