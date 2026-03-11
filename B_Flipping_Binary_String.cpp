#include<bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    
    int t;
    cin >> t;
    while (t--) {
        int n;
    cin >> n;
    string s;
    cin >> s;

    vector<int> ones,zeros;
    for (int i = 0; i < n; i++) {
        if (s[i] == '1') {
            ones.push_back(i+1); 
        } else {
            zeros.push_back(i+1);
        }
    }
    if (ones.size()%2 == 0) {
        
        cout << ones.size() <<endl;
        for (int i = 0 ; i < ones.size() ; i++) {
            cout << ones[i] <<" ";
        }
       
    } 
    else if (zeros.size() %2 != 0) {
    cout << zeros.size() <<endl;
        for (int i = 0 ; i < zeros.size() ; i++) {
            cout << zeros[i] <<" ";
        }
       
    } 
    else {
        cout << -1;
    }
    cout << endl;
    }
    
    return 0;
}