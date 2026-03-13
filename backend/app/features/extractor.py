import re
import urllib.parse
import tldextract

def extract_features(url: str) -> dict:
    """
    Extracts features from the given URL for phishing classification.
    """
    features = {}
    
    # 1. Length of URL
    features['url_length'] = len(url)
    
    # 2. Presence of HTTPS
    parsed_url = urllib.parse.urlparse(url)
    features['uses_https'] = 1 if parsed_url.scheme == 'https' else 0
    
    # 3. Use of IP address in domain
    # Simple regex for IPv4
    ip_pattern = re.compile(r'^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$')
    features['has_ip'] = 1 if ip_pattern.match(parsed_url.netloc) else 0
    
    # 4. Count of subdomains
    ext = tldextract.extract(url)
    subdomains = ext.subdomain.split('.') if ext.subdomain else []
    features['num_subdomains'] = len(subdomains)
    
    # 5. Number of '@' symbols (used to obscure real domain)
    features['num_at_symbols'] = url.count('@')
    
    # 6. Number of hyphens in domain (common in phishing combos)
    features['num_hyphens_domain'] = ext.domain.count('-')
    
    # 7. Presence of suspicious keywords in the url
    suspicious_keywords = ['login', 'update', 'secure', 'verify', 'account', 'banking', 'paypal', 'signin', 'admin', 'password']
    features['has_suspicious_keywords'] = sum(1 for keyword in suspicious_keywords if keyword in url.lower())
    
    return features
