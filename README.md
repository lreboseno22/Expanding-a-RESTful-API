## NOTES ON LECTURE SLIDES

# REST APIs

Representational State Transfer (REST) 
- provide guiding principles for building robust, scalable APIs

- RESTful web APIs utilize HTTP methods to access resources via URL - encoded parameters, and send data in JSON (XML) format

# SIX GUIDING PRINCIPLES FOR BUILDING RESTful service interfaces
- Uniform interface: everything has an id number and you give it everything it needs to make modify/edit item
    - Resource identification through requests (IDs)
    - Resource manipulation through representation

    Aside: HATEOAS

- Client-server: server and client are two separate entities
FLEXIBLITY AND SCALABLIITY
    - Separation of concerns (the user interface is separate from data storage and manipulation).
    - Different interfaces allow multiple front-ends with a single backend. 

- Stateless: 
    - current configuration of an application
    - data doesn't exist in the application, just handles the data

- Cacheable: data must be defined as cachable or non-cachable
    - store data for a specified period of time, allowing the client to reuse that data until it expires and needs to be refreshed
    - helps application scale, eliminates the need for additional client-server interactions within a time period.

- Layered system:the end user not being to tell if they are at a 
    - improve scalability 
    - 

- Code on demand: servers can extend client functionality by sending executable code, scripts, or applets for download and execution.
    - server provide portions of their functionality in the form of code
    - the client simply needs to execute the code

## Advantages of REST
- Scalability because of separation of client and server
- Portability because of separation, it can be ported to different platforms and systems without any changes
- Data Structure because of JSON data is more compact, easier to readm safer than XML, smaller file size so it's faster
- Integration because they are easy to integrate into application, front-end devs can focue more on client-side tasks rather than the server-side.


## Disadvantages of REST
- API version control and endpoint reliability
- More data than necessary because REST responses contain far more data than a client needs for their requests
- False sense of security because of the layered architecture
