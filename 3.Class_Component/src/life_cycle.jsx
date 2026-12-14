// Q.what is life cycle method in react?
// => when a component is created, updated, or remove , 
//    automatically react will call some methods in the background, 
//    these methods are called life cycle methods 


// =>There are 3 phases in life cycle methods
// 1. Mounting phase => when a component is created and inserted into the DOM
                        //=>Methods in mounting phase are
                        // 1. constructor() => it is used to initialize the set state or value
                        // 2. render() => it is used to render the component (to show the UI)
                        // 3. componentDidMount() => it is used to perform side effects after the component is rendered (after a api call to show the data in the UI)
                        //
                        
// 2. Updating phase => when a component is updated or re-rendered
// 3. Unmounting phase => when a component is removed from the DOM
